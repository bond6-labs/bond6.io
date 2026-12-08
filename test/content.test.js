import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fromRss,fromBluesky,storeItems,suppressItems,resolveShortLink,prune,poll,pollIntervalMs,retryIntervalMs,readBody,publisherPreview,fetchPublisherPreview} from '../src/ingest.js';
import {classify,selectionGate,canonical,contentHash,usableText,publicExcerpt,restrictedStory} from '../src/content.js';
import {validateNote,approved} from '../src/ai.js';
import {database} from './db.js';
import {story,source,now,note,review} from './fixtures.js';
test('Human Pulse excludes Digital Life in both languages',()=>{
  for(const [title,excerpt,src] of [
    ['A family uses a new online platform','Family members share their daily routine online.',{}],
    ['数字生活里的家庭','家人分享使用网络平台的生活体验。',{}],
    ['An artist paints her family','A painter describes her studio and the making of a portrait.',{}],
    ['艺术家与家人的肖像','画家分享创作家庭肖像的经历。',{}]
  ]){const result=classify(title,excerpt,src);assert.ok(result.lane!=='human'||result.subject!=='digital',title);}
  assert.equal(classify('A family uses a new online platform','Family members share their daily routine online.',{}).lane,null);
  assert.equal(classify('数字生活里的家庭','家人分享使用网络平台的生活体验。',{}).lane,null);
  assert.equal(classify('An artist paints her family','A painter describes her studio and the making of a portrait.',{}).lane,'human');
  assert.equal(classify('AI models are changing jobs','AI systems may replace office workers.',{}).lane,'ai');
  assert.equal(classify('Artists build open AI models','The artists build AI models in a studio.',{id:'roger-ebert',lane:'human'}).lane,null);
});
test('device launches do not become Human Pulse through generic support language',()=>{
  const title='华为发布了大折叠手机和小折叠电脑，但 1 亿鸿蒙设备才是最大的亮点';
  assert.equal(classify(title,'华为推出折叠手机，系统支持多种设备。',{id:'ifanr'}).lane,null);
  assert.equal(classify('华为推出手机 AI 智能体','人工智能智能体发布，能够自动化工作。',{id:'ifanr'}).lane,'ai');
  assert.equal(classify('OPPO Reno17 Pro 体验：在手机里装进一只猫，分几步？','OPPO 工业设计总监介绍手机设计和工艺。',{id:'ifanr'}).lane,null);
  assert.equal(classify('华为 Mate X8 评测：终局之战','设计师介绍手机的工业设计。',{}).lane,null);
  assert.equal(classify('30.98 万元起，领克 900L 想让大七座 SUV 重新成为主流丨广州车展','汽车满足家庭需求，展示设计。',{}).lane,null);
});
test('public excerpts are bounded and subscription detection avoids incidental Premium mentions',()=>{
  assert.ok(publicExcerpt('A writer explores memory. '.repeat(100)).length<=300);
  assert.ok(publicExcerpt('一位作家记录生活与记忆。'.repeat(100)).length<=300);
  assert.equal(publicExcerpt('Bookseller , with care .… The post A song appeared first on Stereogum .'),'Bookseller, with care.');
  assert.doesNotMatch(publicExcerpt('A report. " data-has-syndication-rights="1" src="https://example.org/a.jpg"/>'),/data-has|src=/);
  assert.equal(restrictedStory({url:'https://thequietus.com/subscriber-area/music'}),true);
  assert.equal(restrictedStory({title:'Premium: A paid essay'}),true);
  assert.equal(restrictedStory({title:'How YouTube Premium affects musicians'}),false);
});
test('RSS preserves Chinese, author and publication; Atom updated is not publication',()=>{
  const [s]=fromRss('<rss><channel><item><title>音乐与我的生活</title><link>https://example.org/a?utm_source=x</link><dc:creator>李明</dc:creator><description>这是我在家录制一首歌曲的经历，写下音乐创作的过程。</description><pubDate>Thu, 12 Nov 2026 12:00:00 GMT</pubDate></item></channel></rss>',source);
  assert.equal(s.original_lang,'zh');assert.equal(s.author,'李明');assert.equal(s.lane,'human');assert.equal(s.original_published_at,now-86400000);assert.equal(s.url,'https://example.org/a');
  const [atom]=fromRss('<feed><entry><title>Writing a poem</title><link href="https://example.org/p"/><updated>2026-11-12T00:00Z</updated><author><name>Ada</name></author></entry></feed>',source);
  assert.equal(atom.original_published_at,null);assert.equal(atom.author,'Ada');
  const [declaredChinese]=fromRss('<rss><channel><item><title>China’s AI Short-Drama Boom</title><link>https://example.org/chinese-publisher</link><description>An English metadata summary for a Chinese-language publication.</description></item></channel></rss>',{...source,language:'zh'});
  assert.equal(declaredChinese.original_lang,'zh');
});
test('RSS media previews retain only public image, audio and video links',()=>{
  const [s]=fromRss('<rss><channel><item><title>一首歌的现场版本</title><link>https://example.org/live</link><description>一段关于音乐现场录制、听众与创作过程的中文文章。</description><media:thumbnail url="https://cdn.example.org/live.jpg" title="演出现场"/><enclosure url="https://cdn.example.org/live.mp3" type="audio/mpeg"/><media:content url="https://www.youtube.com/watch?v=abcdef12345" type="video/mp4"/></item></channel></rss>',source);
  assert.equal(s.image_url,'https://cdn.example.org/live.jpg');
  assert.equal(s.audio_url,'https://cdn.example.org/live.mp3');
  assert.equal(s.video_url,'https://www.youtube-nocookie.com/embed/abcdef12345');
  const [unsafe]=fromRss('<rss><channel><item><title>A recording at home</title><link>https://example.org/recording</link><description>A long enough description of recording songs at home with friends and trying each arrangement before releasing it.</description><media:thumbnail url="http://127.0.0.1/private.jpg"/></item></channel></rss>',source);
  assert.equal(unsafe.image_url,null);
  const [insecureVideo]=fromRss('<rss><channel><item><title>A recording at home</title><link>https://example.org/insecure-video</link><description>A long enough description of recording songs at home with friends and trying each arrangement before releasing it.</description><enclosure url="http://cdn.example.org/wrong-attachment.mp4" type="video/mp4"/></item></channel></rss>',source);
  assert.equal(insecureVideo.video_url,null);
});
test('RSS publisher media supports medium=image and safe embedded feed previews',()=>{
  const [structured]=fromRss('<rss><channel><item><title>A working artist records music at home</title><link>https://example.org/structured</link><description>A detailed account of recording music with friends and testing arrangements over several evenings.</description><media:content url="https://cdn.example.org/ghost-cover.jpg" medium="image"/></item></channel></rss>',source);
  assert.equal(structured.image_url,'https://cdn.example.org/ghost-cover.jpg');
  const [embedded]=fromRss('<rss><channel><item><title>A writer shares a studio session</title><link>https://example.org/embedded</link><content:encoded><![CDATA[<p>A detailed account of music and creative work.</p><img src="https://cdn.example.org/cover.webp" width="1200" height="675"><audio src="https://cdn.example.org/session.mp3"></audio><iframe src="https://www.youtube.com/embed/abcdef12345"></iframe>]]></content:encoded></item></channel></rss>',source);
  assert.equal(embedded.image_url,'https://cdn.example.org/cover.webp');
  assert.equal(embedded.audio_url,'https://cdn.example.org/session.mp3');
  assert.equal(embedded.video_url,'https://www.youtube-nocookie.com/embed/abcdef12345');
  const [tracker]=fromRss('<rss><channel><item><title>A writer shares a studio session</title><link>https://example.org/tracker</link><content:encoded><![CDATA[<p>A detailed account of music and creative work.</p><img src="https://cdn.example.org/tracking.gif" width="1" height="1"><img src="https://cdn.example.org/cover.jpg"></img>]]></content:encoded></item></channel></rss>',source);
  assert.equal(tracker.image_url,'https://cdn.example.org/cover.jpg');
});
test('Atom HTML content retains its feed-supplied image without a page fetch',()=>{
  const [atom]=fromRss('<feed><entry><title>A gallery opens</title><link href="https://example.org/gallery"/><content type="html"><![CDATA[<p>A short note about the opening.</p><figure><img src="https://cdn.example.org/gallery.jpg" width="1600" height="1000"></figure>]]></content></entry></feed>',source);
  assert.equal(atom.image_url,'https://cdn.example.org/gallery.jpg');
});
test('opt-in publisher previews use exposed metadata only and stay same-site',async()=>{
  const html='<!doctype html><meta property="og:description" content="A publisher supplied description of a model release and its effects on people."><meta property="og:image" content="https://cdn.openai.com/preview.png"><audio src="https://cdn.openai.com/briefing.mp3"></audio>';
  assert.deepEqual(publisherPreview(html),{description:'A publisher supplied description of a model release and its effects on people.',image_url:'https://cdn.openai.com/preview.png',audio_url:'https://cdn.openai.com/briefing.mp3',video_url:null});
  let called=0;
  const preview=await fetchPublisherPreview({url:'https://openai.com/index/example/'},{site:'https://openai.com/',article_preview:true},async()=>{called++;return new Response(html,{headers:{'content-type':'text/html'}});});
  assert.equal(called,1);assert.equal(preview.image_url,'https://cdn.openai.com/preview.png');
  const blocked=await fetchPublisherPreview({url:'https://other.example/story'},{site:'https://openai.com/',article_preview:true},async()=>{throw new Error('must not fetch');});
  assert.deepEqual(blocked,{});
});
test('publisher preview follows one same-site canonical redirect but not a cross-site redirect',async()=>{
  const html='<!doctype html><meta property="og:image" content="https://cdn.openai.com/preview.png">';
  const calls=[];
  const preview=await fetchPublisherPreview({url:'https://openai.com/index/example'},{site:'https://openai.com/',article_preview:true},async url=>{
    calls.push(url);
    return url.endsWith('/') ? new Response(html,{headers:{'content-type':'text/html'}}) : new Response(null,{status:308,headers:{location:'/index/example/'}});
  });
  assert.equal(preview.image_url,'https://cdn.openai.com/preview.png');
  assert.deepEqual(calls,['https://openai.com/index/example','https://openai.com/index/example/']);
  let crossSiteCalls=0;
  const blocked=await fetchPublisherPreview({url:'https://openai.com/index/example'},{site:'https://openai.com/',article_preview:true},async()=>{
    crossSiteCalls++;return new Response(null,{status:302,headers:{location:'https://other.example/story'}});
  });
  assert.deepEqual(blocked,{});assert.equal(crossSiteCalls,1);
});
test('unsafe URLs and document declarations are rejected',()=>{
  for(const url of ['javascript:alert(1)','http://127.0.0.1/a','https://name:password@example.org'])assert.equal(canonical(url),null);
  assert.throws(()=>fromRss('<!DOCTYPE x><rss/>',source));
});
test('a large count of ordinary XML entities falls back without weakening entity limits',()=>{
  const entities='&amp;'.repeat(10_100);
  const [item]=fromRss(`<rss><channel><item><title>Reflective culture note</title><link>https://example.org/note</link><description>A writer reflects on a poem and memory. ${entities}</description></item></channel></rss>`,{...source,short_excerpt:true});
  assert.equal(item.title,'Reflective culture note');
  assert.match(item.excerpt,/writer reflects/);
});
test('feed reads stop after the bounded item window before a historic archive can exceed the body limit',async()=>{
  const encoder=new TextEncoder();
  const items=Array.from({length:40},(_,i)=>`<item><title>Entry ${i}</title></item>`).join('');
  const stream=new ReadableStream({start(controller){
    controller.enqueue(encoder.encode(`<rss><channel>${items}`));
    controller.enqueue(encoder.encode('x'.repeat(1_100_000)));
    controller.close();
  }});
  const body=await readBody(new Response(stream));
  assert.match(body,/<item><title>Entry 39<\/title><\/item>/);
  assert.ok(body.length<100_000);
});
test('source polling uses a bounded fast lane without accelerating every feed',()=>{
  assert.equal(pollIntervalMs({poll_minutes:10}),10*60_000);
  assert.equal(pollIntervalMs({}),45*60_000);
  assert.equal(pollIntervalMs({poll_minutes:1}),10*60_000);
  assert.equal(pollIntervalMs({poll_minutes:999}),999*60_000);
  assert.equal(pollIntervalMs({poll_minutes:9999}),1440*60_000);
  assert.equal(retryIntervalMs({poll_minutes:45},9),45*60_000);
  assert.equal(retryIntervalMs({poll_minutes:480},9),480*60_000);
});
test('declared poetry and cultural-audio feeds can use concise source notes without opening the general gate',async()=>{
  assert.equal(classify('A new poem by Mira','A spare poem about memory.',{lane:'human',format:'poetry'}).lane,'human');
  assert.equal(classify('Podcast episode: a poet on memory','A cultural conversation about poetry and writing.',{lane:'human',format:'podcast'}).lane,'human');
  const body='<rss><channel><item><title>A new poem by Mira</title><link>https://example.org/poem</link><description>A small poem about memory, morning light, and returning home.</description></item></channel></rss>';
  const result=await poll({id:'poetry',kind:'rss',url:'https://example.org/feed',language:'en',lane:'human',format:'poetry',short_excerpt:true},{},now,async()=>new Response(body,{headers:{etag:'test'}}));
  assert.equal(result.usable_items,1);assert.equal(result.items.length,1);
  const generic=await poll({id:'generic',kind:'rss',url:'https://example.org/feed',language:'en',lane:'human'},{},now,async()=>new Response(body));
  assert.equal(generic.usable_items,0);
});
test('classification follows content, not publication names',()=>{
  assert.equal(classify('A musician rehearses a new jazz album','Music and guitar performances',{name:'AI Newspaper'}).lane,'human');
  assert.equal(classify('Artificial intelligence replaces painting work','Artists discuss AI losing commissions',{essays:true}).lane,'ai');
  assert.equal(classify('Office announcements','Company meeting tomorrow',{}).lane,null);
  assert.equal(classify('A deal to make more money','This makes no sense to me',{}).lane,null);
  assert.equal(classify('NVIDIA financing','The consortium is raising money',{}).lane,null);
  assert.equal(classify('Humyn Labs raises a $40m Series A','The AI startup announced a venture funding round led by investors.',{}).lane,null);
  assert.equal(classify('Startup funding promises to automate jobs','Investors led a Series A venture funding round for the AI company.',{}).lane,null);
  assert.equal(classify('New luxury residence opens beside the river','A property developer presents its architecture showroom and real estate project.',{}).lane,null);
  assert.equal(classify('How many carbohydrates should runners eat?','A nutrition guide recommends calories, supplements and a training plan.',{}).lane,null);
  assert.equal(classify('大模型怎样影响小说写作','作者们讨论人工智能对创作的影响').lane,'ai');
  assert.equal(classify('Meet the National Book Award finalists','A short announcement.',{id:'literary-hub'}).lane,null);
  assert.deepEqual(classify('Tara Cunningham – Warm Ground','A record review.',{id:'quietus',essays:true}),{lane:'human',subject:'music'});
  assert.equal(classify('Trump DOJ Folds, Agrees To Permanent Ban On Censoring ICE Tracking Group And App','The case concerns social media companies and government speech policy.',{id:'techdirt'}).lane,null);
  assert.equal(classify('The End Of Copyright-Locked Software','AI clean-room tools and Claude change how software can be rebuilt, with consequences for copyright.',{id:'techdirt'}).lane,'ai');
  assert.equal(classify('A facial recognition system changes public workers’ privacy','The automated decision affects workers and privacy rights.',{id:'techdirt'}).lane,'ai');
  assert.equal(classify('Election campaign launches today','Candidates debate the future of the country.',{}).lane,null);
  assert.equal(classify('Neighbours build a mutual-aid garden','Volunteers support families through a difficult winter.',{}).lane,'human');
  assert.equal(classify('AI mentioned in a company announcement','A company has a meeting tomorrow.',{}).lane,null);
  assert.equal(classify('A lab publishes AI research','A report documents a new benchmark for model capabilities.',{}).lane,'ai');
  assert.equal(classify('An AI lab launches a model with new reasoning capabilities','A report documents the release and benchmark results.',{}).lane,'ai');
  assert.equal(classify('Mathematician says AI found a proof of the Riemann hypothesis','A formal Lean verification is awaiting independent review.',{id:'quanta',lane:'ai'}).lane,'ai');
  assert.equal(classify('A mathematician proves a theorem about prime numbers','The proof was published in a mathematics journal.',{id:'quanta',lane:'ai'}).lane,null);
  assert.equal(classify('I learned to climb after an injury','A personal account of recovery, training and returning to a mountain route.',{}).lane,'human');
  assert.equal(classify('A photographer documents a changing shoreline','A reported account follows the artist’s fieldwork and photographs over a decade.',{}).lane,'human');
  assert.equal(classify('An artist discusses AI tools','A detailed conversation about art, creative work and how an algorithm changes the studio.',{lane:'human',essays:true}).lane,'human');
  assert.equal(classify('A design publisher announces a new page','The publication shares a brief site update.',{essays:true}).lane,null);
  assert.equal(classify('A painter reflects on a decade in the studio','An interview follows the artist’s process, materials and changing practice.',{essays:true}).lane,'human');
  assert.equal(classify('An AI benchmark launches','A report documents a new model capability.',{lane:'human'}).lane,null);
});
test('incidental AI references and metaphorical deployment stay out of AI Wave',()=>{
  const title='How to Criticize with Kindness: Philosopher Daniel Dennett on the Four Steps to Arguing Intelligently';
  const excerpt='In disputes upon moral or scientific points, Arthur Martine counseled in his guide to the art of conversation. When we argue, we deploy the artillery of righteousness behind a keyboard. Daniel Dennett, whom artificial intelligence pioneer Marvin Minsky called a philosopher, offers a critique of how to argue charitably.';
  const source={id:'marginalian',lane:'human',essays:true};
  const gate=selectionGate(title,excerpt,source);
  assert.equal(gate.signals.system,true);
  assert.equal(gate.signals.movement,false);
  assert.equal(gate.ai,false);
  assert.deepEqual(classify(title,excerpt,source),{lane:'human',subject:'writing'});
});
test('headlines retain their final word and long social posts are not chopped into headlines',()=>{
  const [rss]=fromRss('<rss><channel><item><title>Trump DOJ Folds, Agrees To Permanent Ban On Censoring ICE Tracking Group And App</title><link>https://example.org/a</link><description>AI policy and the impact on people and culture gives this feed item enough source text for a focused classification.</description></item></channel></rss>',source);
  assert.equal(rss.title,'Trump DOJ Folds, Agrees To Permanent Ban On Censoring ICE Tracking Group And App');
  const post={author:{handle:'writer.test',did:'did:plc:abc',displayName:'A Writer'},uri:'at://did:plc:abc/app.bsky.feed.post/xyz',record:{text:'This is a deliberately long social post without a concluding sentence '.repeat(6),createdAt:'2026-11-13T10:00Z'}};
  const [social]=fromBluesky(JSON.stringify({feed:[{post}]}),{handle:'writer.test'});
  assert.match(social.title,/…$/);assert.ok(social.title.length<=181);
});
test('source prefixes and quoted Bluesky link previews use clean publisher headlines',()=>{
  const [rss]=fromRss('<rss><channel><item><title>Lawfare Daily: Aya Ibrahim on Progressive Priorities for the New Democratic Congress</title><link>https://example.org/lawfare</link><description>A detailed discussion of artificial intelligence policy and public life with enough source text for selection.</description></item></channel></rss>',{...source,title_prefixes:['Lawfare Daily']});
  assert.equal(rss.title,'Aya Ibrahim on Progressive Priorities for the New Democratic Congress');
  const post={author:{handle:'anildash.com',did:'did:plc:dash',displayName:'Anil Dash'},uri:'at://did:plc:dash/app.bsky.feed.post/example',record:{text:'sf.gazetteer.co/theyve-pickl... From January: "These guys like Thiel have been fixated for 30 years on trying to normalize slurs."',createdAt:'2026-11-16T17:53:57.950Z'},embed:{media:{external:{uri:'https://sf.gazetteer.co/theyve-pickled-each-others-brains',title:'‘They’ve pickled each others’ brains’',description:'A long interview about technology and culture.',thumb:'https://cdn.bsky.app/img/feed_thumbnail/plain/did:example/thumb'}}}};
  const [shared]=fromBluesky(JSON.stringify({feed:[{post}]}),{handle:'anildash.com'});
  assert.equal(shared.title,'‘They’ve pickled each others’ brains’');assert.equal(shared.url,'https://sf.gazetteer.co/theyve-pickled-each-others-brains');assert.match(shared.image_url,/cdn\.bsky\.app/);
});
test('a stricter re-fetch retires a formerly accepted card from its live lane',async()=>{
  const db=database(),old=story(81,{source_id:'techdirt',source:'Techdirt',lane:'ai',subject:'digital'});
  await storeItems(db,{...source,id:'techdirt',name:'Techdirt'},[old],now);
  await suppressItems(db,{id:'techdirt'},[old.url],now+1);
  assert.equal((await db.prepare('SELECT lane FROM stories WHERE url=?').bind(old.url).first()).lane,null);
});
test('cultural headlines and AI model development stay in their intended lanes',()=>{
  const literature={id:'literary-hub',essays:true};
  assert.equal(classify('2026 was the Year of the Classicist','The year sounds like the future, with marketed AI apocalypses and mass surveillance. Americans became obsessed with classicists and translations of The Odyssey.',literature).lane,'human');
  assert.equal(classify('The poet confronting AI and surveillance','An author explores AI and its impact on writing and creative work.',literature).lane,'ai');
  assert.equal(classify('Writers are losing jobs','A report describes AI replacing writers at work.',literature).lane,'ai');
  assert.equal(classify('Nvidia teams up with AI labs and cybersecurity firms to build its next generation of open AI models','Nvidia announced the Nemotron model family, designed for code and knowledge agents.',{id:'the-decoder'}).lane,'ai');
  assert.equal(classify('A model family expands','A new software model family is announced.',{}).lane,null);
  assert.equal(classify('AI研究团队开发新一代人工智能模型','研究人员介绍模型的能力和训练。',{}).lane,'ai');
  assert.equal(classify('古典文学作家与读者','作者评论人类文学，也提及人工智能和监控。',{essays:true}).lane,'human');
  assert.equal(classify('一家人互助照顾患病的母亲','家人分享社区照料和互助经历。',{}).lane,'human');
});
test('repair migration changes only the verified stories and preserves discovery dates',async()=>{
  const db=database(),urls=['https://lithub.com/2026-was-the-year-of-the-classicist/','https://the-decoder.com/nvidia-teams-up-with-ai-labs-and-cybersecurity-firms-to-build-its-next-generation-of-open-ai-models/'];
  try{
    await storeItems(db,{...source,id:'literary-hub'},[story(901,{url:urls[0],lane:'ai'})],now);
    await storeItems(db,{...source,id:'the-decoder'},[story(902,{url:urls[1],lane:'human'})],now);
    await storeItems(db,source,[story(903,{lane:'human'})],now);
    db.sql.exec(readFileSync(new URL('../migrations/0023_correct_lane_examples.sql',import.meta.url),'utf8'));
    assert.equal(db.sql.prepare('SELECT lane FROM stories WHERE url=?').get(urls[0]).lane,'human');
    assert.equal(db.sql.prepare('SELECT lane FROM stories WHERE url=?').get(urls[1]).lane,'ai');
    assert.equal(db.sql.prepare('SELECT lane FROM stories WHERE url=?').get(story(903).url).lane,'human');
    assert.ok(db.sql.prepare('SELECT discovered_at FROM stories').all().every(row=>row.discovered_at===now));
  }finally{db.sql.close();}
});
test('social share date is never an article date; distinctive commentary keeps its own author and permalink',()=>{
  const post={author:{handle:'writer.test',did:'did:plc:abc',displayName:'A Writer'},uri:'at://did:plc:abc/app.bsky.feed.post/xyz',record:{text:'Worth a read',createdAt:'2026-11-13T10:00Z'},embed:{external:{uri:'https://example.org/2020/article',title:'AI and the artist',description:'An account of creative work'}}};
  const parse=p=>fromBluesky(JSON.stringify({feed:[{post:p}]}),{handle:'writer.test'});
  const [share]=parse(post);assert.equal(share.original_published_at,null);assert.equal(share.author,null);assert.equal(share.content_type,'shared-article');
  const [comment]=parse({...post,record:{...post.record,text:'I worked on this painting every morning and kept returning to the light falling across the room. The process helped me see how the colors changed throughout the day.'}});
  assert.match(comment.url,/bsky.app/);assert.equal(comment.author,'A Writer');assert.equal(comment.canonical_url,'https://example.org/2020/article');
  assert.equal(fromBluesky(JSON.stringify({feed:[{post,reason:{}},{post,reply:{}}]}),{handle:'writer.test'}).length,0);
});
test('shortener resolution stops at destination and rejects private redirects',async()=>{
  let calls=0;assert.equal(await resolveShortLink('https://t.co/abc',async()=>{calls++;return new Response(null,{status:302,headers:{location:'https://example.org/a?utm_source=social'}});}), 'https://example.org/a');assert.equal(calls,1);
  assert.equal(await resolveShortLink('https://t.co/abc',async()=>new Response(null,{status:302,headers:{location:'http://127.0.0.1/'}})),'https://t.co/abc');
});
test('40-item ingestion stays under D1 limits; edits invalidate translations without changing discovery',async()=>{
  const db=database();const items=await Promise.all(Array.from({length:40},async(_,i)=>{const s=story(i);s.content_hash=await contentHash(s);return s;}));
  await storeItems(db,source,items,now);assert.ok(db.maxBinds<=100);assert.ok(db.queries<30);assert.equal(db.sql.prepare('SELECT count(*) AS n FROM stories').get().n,40);
  db.sql.prepare('UPDATE stories SET title_zh=? WHERE url=?').run('旧译文',items[0].url);
  const changed={...items[0],title:'A new guitar recording'};changed.content_hash=await contentHash(changed);
  await storeItems(db,source,[changed],now+5000);const stored=await db.prepare('SELECT * FROM stories WHERE url=?').bind(changed.url).first();
  assert.equal(stored.discovered_at,now);assert.equal(stored.title_zh,null);assert.equal(stored.content_hash,changed.content_hash);
  await storeItems(db,{...source,kind:'bluesky',name:'Sharer'},[{...changed,original_published_at:null}],now+10000);
  assert.equal((await db.prepare('SELECT * FROM stories WHERE url=?').bind(changed.url).first()).author,'Leah');
});
test('a later feed-supplied preview backfills a text-only card even when an older hash matches',async()=>{
  const db=database();
  const initial=story(92,{content_hash:'legacy-hash',image_url:null});
  await storeItems(db,source,[initial],now);
  const refreshed={...initial,image_url:'https://cdn.example.org/guardian-preview.jpg'};
  await storeItems(db,source,[refreshed],now+5_000);
  const stored=await db.prepare('SELECT image_url FROM stories WHERE url=?').bind(initial.url).first();
  assert.equal(stored.image_url,'https://cdn.example.org/guardian-preview.jpg');
});
test('unsupported notes fail deterministic validation and source comparison',()=>{
  const s=story(),valid=note(s);assert.equal(validateNote(valid,s),true);assert.equal(usableText({...s,excerpt:s.title}),false);
  for(const mutate of [n=>n.claims[0].evidence='invented supporting passage',n=>n.claims[0].en+=' There were 999 musicians.',n=>n.zh.title='English only',n=>n.url='https://other.org',n=>n.entities[0].source='Someone absent']){const output=structuredClone(valid);mutate(output);assert.equal(validateNote(output,s),false);}
  assert.equal(approved({...review,names:false}),false);
});
test('retention bounds stories and edition snapshots independently',async()=>{
  const db=database();await storeItems(db,source,[story(1),story(2,{lane:'ai'})],now-8*86400000);
  for(let i=0;i<55;i++)db.sql.prepare('INSERT INTO editions VALUES(?,?,?,?,?,NULL)').run(String(i),'daily',String(i).padStart(3,'0'),now,'{}');
  for(let i=0;i<55;i++)db.sql.prepare('INSERT INTO rhythm_audits VALUES(?,?,?,?,?)').run(String(i).padStart(3,'0'),1,'{}',now,now);
  await prune({DB:db,MAX_STORIES:'1000'},now);assert.equal(db.sql.prepare('SELECT count(*) AS n FROM stories').get().n,1);assert.equal(db.sql.prepare('SELECT count(*) AS n FROM editions').get().n,50);assert.equal(db.sql.prepare('SELECT count(*) AS n FROM rhythm_audits').get().n,50);
});
