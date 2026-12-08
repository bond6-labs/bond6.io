export const sources = [
  // December review: only feeds verified readable and producing fitting items
  // enter the live flow. Others remain candidates or reference-only pending
  // rights, size, format, and editorial-yield checks.
  {id:'99-invisible',name:'99% Invisible',kind:'rss',url:'https://feeds.simplecast.com/BqbsxVfO',site:'https://99percentinvisible.org/',topic:'Design, architecture & human stories',language:'en',lane:'human',format:'podcast',short_excerpt:true,essays:true,poll_minutes:720},
  {id:'roger-ebert',name:'RogerEbert.com',kind:'rss',url:'https://www.rogerebert.com/feed',site:'https://www.rogerebert.com/',topic:'Film, criticism & filmmakers',language:'en',lane:'human',essays:true,poll_minutes:720},
  {id:'this-american-life',name:'This American Life',kind:'rss',url:'https://www.thisamericanlife.org/podcast/rss.xml',site:'https://www.thisamericanlife.org/',topic:'First-person stories & culture',language:'en',lane:'human',format:'podcast',short_excerpt:true,essays:true,state:'candidate',tier:'candidate'},
  {id:'works-in-progress',name:'Works in Progress',kind:'rss',url:'https://www.worksinprogress.news/feed',site:'https://worksinprogress.co/',topic:'Ideas, history & culture',language:'en',lane:'human',essays:true,state:'candidate',tier:'candidate'},
  {id:'transformer-news',name:'Transformer',kind:'rss',url:'https://transformernews.substack.com/feed',site:'https://transformernews.substack.com/',topic:'AI reporting & society',language:'en',lane:'ai',essays:true,state:'candidate',tier:'candidate'},
  {id:'the-sequence',name:'The Sequence',kind:'rss',url:'https://thesequence.substack.com/feed',site:'https://thesequence.substack.com/',topic:'AI research & models',language:'en',lane:'ai',essays:true,state:'candidate',tier:'candidate'},
  {id:'langchain-blog',name:'LangChain Blog',kind:'rss',url:'https://blog.langchain.com/rss.xml',site:'https://www.langchain.com/blog',topic:'AI agents & engineering',language:'en',lane:'ai',state:'candidate',tier:'candidate'},
  {id:'practical-ai',name:'Practical AI',kind:'rss',url:'https://changelog.com/practicalai/feed',site:'https://changelog.com/practicalai',topic:'AI practice & work',language:'en',lane:'ai',format:'podcast',short_excerpt:true,state:'candidate',tier:'candidate'},
  {id:'ai-daily-brief',name:'The AI Daily Brief',kind:'rss',url:'https://anchor.fm/s/f7cac464/podcast/rss',site:'https://aidailybrief.ai/',topic:'AI reporting & analysis',language:'en',lane:'ai',format:'podcast',short_excerpt:true,state:'candidate',tier:'candidate'},
  {id:'intrinsic-perspective',name:'The Intrinsic Perspective',kind:'rss',url:'https://www.theintrinsicperspective.com/feed',site:'https://www.theintrinsicperspective.com/',topic:'AI, consciousness & philosophy',language:'en',lane:'ai',essays:true,state:'candidate',tier:'candidate'},
  {id:'zyxn',name:'卜世',kind:'rss',url:'https://zyxn.fun/index.xml',site:'https://zyxn.fun/',topic:'Reading, humanities & essays',language:'zh',lane:'human',essays:true,state:'candidate',tier:'candidate'},
  {id:'china-ai-record',name:'China AI Record',kind:'rss',url:'https://chinaairecord.com/zh/feeds/all.rss',site:'https://chinaairecord.com/zh/',topic:'Chinese AI releases & records',language:'zh',lane:'ai',state:'candidate',tier:'candidate'},
  {id:'psyche-reference',name:'Psyche',kind:'reference',url:'https://psyche.co/feed/',site:'https://psyche.co/',topic:'Psychology, philosophy & human experience',language:'en',lane:'human',state:'candidate',state_reason:'Official terms limit RSS to personal noncommercial use; request clarification before public reuse.'},
  {id:'zvi-reference',name:'Don’t Worry About the Vase',kind:'reference',url:'https://thezvi.substack.com/feed',site:'https://thezvi.substack.com/',topic:'AI progress & society',language:'en',lane:'ai',state:'candidate',state_reason:'Feed exceeded the bounded 1 MB parser limit; verify a smaller official endpoint before polling.'},
  {id:'dwarkesh-reference',name:'Dwarkesh Podcast',kind:'reference',url:'https://www.dwarkesh.com/feed',site:'https://www.dwarkesh.com/',topic:'AI researchers & interviews',language:'en',lane:'ai',state:'candidate',state_reason:'Feed exceeded the bounded 1 MB parser limit; verify a smaller official endpoint before polling.'},
  // November batch: four verified additions, six budgeted trials (14 checks/day).
  {id:'offing',name:'The Offing',kind:'rss',url:'https://www.theoffingmag.com/feed/',site:'https://www.theoffingmag.com/',topic:'Literature & writers',language:'en',lane:'human',essays:true,poll_minutes:720},
  {id:'my-modern-met',name:'My Modern Met',kind:'rss',url:'https://www.mymodernmet.com/feed',site:'https://www.mymodernmet.com/',topic:'Art & creative practice',language:'en',lane:'human',essays:true,poll_minutes:720},
  {id:'understanding-ai',name:'Understanding AI',kind:'rss',url:'https://www.understandingai.org/feed',site:'https://www.understandingai.org/',topic:'AI evidence & impact',language:'en',lane:'ai',essays:true,poll_minutes:720},
  {id:'buzhi-reading',name:'不止读书',kind:'rss',url:'http://www.ximalaya.com/album/47548262.xml',site:'https://www.ximalaya.com/album/47548262',topic:'Books & cultural conversation',language:'zh',lane:'human',format:'podcast',short_excerpt:true,essays:true,poll_minutes:720},
  {id:'design-milk',name:'Design Milk',kind:'rss',url:'https://design-milk.com/feed/',site:'https://design-milk.com/',topic:'Design & creative practice',language:'en',lane:'human',state:'candidate',tier:'candidate',essays:true,poll_minutes:1440},
  {id:'ploughshares',name:'Ploughshares',kind:'rss',url:'https://www.pshares.org/feed',site:'https://www.pshares.org/',topic:'Literature & writers',language:'en',lane:'human',state:'candidate',tier:'candidate',essays:true,poll_minutes:1440},
  {id:'ars-ai',name:'Ars Technica — AI',kind:'rss',url:'https://arstechnica.com/ai/feed/',site:'https://arstechnica.com/',topic:'AI research & society',language:'en',lane:'ai',state:'candidate',tier:'candidate',poll_minutes:1440},
  {id:'zhidx',name:'智东西',kind:'rss',url:'https://www.zhidx.com/rss',site:'https://www.zhidx.com/',topic:'AI industry & impact',language:'zh',lane:'ai',state:'candidate',tier:'candidate',poll_minutes:1440},
  {id:'leiphone',name:'雷峰网',kind:'rss',url:'https://www.leiphone.com/feed',site:'https://www.leiphone.com/',topic:'AI research & society',language:'zh',lane:'ai',state:'candidate',tier:'candidate',poll_minutes:1440},
  {id:'latepost',name:'晚点 LatePost',kind:'rss',url:'https://rsshub.bestblogs.dev/latepost',site:'https://www.latepost.com/',topic:'AI industry & impact',language:'zh',lane:'ai',state:'candidate',tier:'candidate',poll_minutes:1440},
  // Human Pulse — original reporting, criticism, and first-person practice.
  { id: 'bandcamp', name: 'Bandcamp Daily', kind: 'rss', url: 'https://daily.bandcamp.com/feed/', site: 'https://daily.bandcamp.com/', topic: 'Music', essays: true },
  { id: 'sspai', name: '少数派', kind: 'rss', url: 'https://sspai.com/feed', site: 'https://sspai.com/', topic: 'Life online', essays: true },
  { id: 'harvard-arts', name: 'Harvard Gazette — Arts & Humanities', kind: 'rss', url: 'https://news.harvard.edu/gazette/section/arts-humanities/feed/', site: 'https://news.harvard.edu/gazette/section/arts-humanities/', topic: 'Arts & humanities', essays: true, poll_minutes: 180 },
  { id: 'public-domain-review', name: 'The Public Domain Review', kind: 'rss', url: 'https://publicdomainreview.org/feed/', site: 'https://publicdomainreview.org/', topic: 'History & culture', essays: true, poll_minutes: 180 },
  { id: 'jstor-daily', name: 'JSTOR Daily', kind: 'rss', url: 'https://daily.jstor.org/feed/', site: 'https://daily.jstor.org/', topic: 'Culture & ideas', essays: true, poll_minutes: 180 },
  { id: 'aeon', name: 'Aeon', kind: 'rss', url: 'https://aeon.co/essays/feed.rss', site: 'https://aeon.co/', topic: 'Ideas & first-person essays', essays: true, poll_minutes: 180 },
  { id: 'aquarium-drunkard', name: 'Aquarium Drunkard', kind: 'rss', url: 'https://aquariumdrunkard.com/feed/', site: 'https://aquariumdrunkard.com/', topic: 'Music', essays: true },
  { id: 'literary-hub', name: 'Literary Hub', kind: 'rss', url: 'https://lithub.com/feed/', site: 'https://lithub.com/', topic: 'Literature', essays: true },
  { id: 'colossal', name: 'Colossal', kind: 'rss', url: 'https://www.thisiscolossal.com/feed/', site: 'https://www.thisiscolossal.com/', topic: 'Visual arts', essays: true },
  { id: 'hyperallergic', name: 'Hyperallergic', kind: 'rss', url: 'https://hyperallergic.com/feed/', site: 'https://hyperallergic.com/', topic: 'Visual arts', essays: true },
  { id: 'creative-boom', name: 'Creative Boom', kind: 'rss', url: 'https://www.creativeboom.com/feed/', site: 'https://www.creativeboom.com/', topic: 'Visual arts', essays: true },
  { id: 'creative-independent', name: 'The Creative Independent', kind: 'rss', url: 'https://thecreativeindependent.com/feed.xml', site: 'https://thecreativeindependent.com/', topic: 'Creative Practice', essays: true, poll_minutes: 180 },
  { id: 'quietus', name: 'The Quietus', kind: 'rss', url: 'https://thequietus.com/feed/', site: 'https://thequietus.com/', topic: 'Music', essays: true },
  { id: 'kleon', name: 'Austin Kleon', kind: 'rss', url: 'https://austinkleon.com/feed/', site: 'https://austinkleon.com/', topic: 'Writing & publishing', essays: true },
  { id: 'appleton', name: 'Maggie Appleton', kind: 'rss', url: 'https://maggieappleton.com/rss.xml', site: 'https://maggieappleton.com/', topic: 'Writing & publishing', essays: true },
  { id: 'dash', name: 'Anil Dash', kind: 'rss', url: 'https://www.anildash.com/feed.xml', site: 'https://www.anildash.com/', topic: 'First-person accounts', essays: true },
  { id: 'kaix', name: 'KAIX.IN', kind: 'rss', url: 'https://kaix.in/feed/', site: 'https://kaix.in/', topic: 'Reading & personal essays', essays: true, poll_minutes: 180 },
  { id: 'maohang', name: 'Maohang Gao', kind: 'rss', url: 'https://kangaroogao.com/atom.xml', site: 'https://kangaroogao.com/', topic: 'Travel, reading & essays', essays: true, poll_minutes: 180 },
  { id: 'conge', name: 'Conge', kind: 'rss', url: 'https://conge.github.io/feed.xml', site: 'https://conge.github.io/', topic: 'Life, running & reading', essays: true, poll_minutes: 180 },
  { id: 'hehew', name: '赫赫文王', kind: 'rss', url: 'https://kqh.me/index.xml', site: 'https://kqh.me/', topic: 'Humanities & daily life', essays: true, poll_minutes: 180 },
  { id: 'electric-literature', name: 'Electric Literature', kind: 'rss', url: 'https://electricliterature.com/feed/', site: 'https://electricliterature.com/', topic: 'Literature & writers', essays: true, poll_minutes: 90 },
  { id: 'paris-review', name: 'The Paris Review', kind: 'rss', url: 'https://www.theparisreview.org/blog/feed/', site: 'https://www.theparisreview.org/', topic: 'Writers & literature', essays: true, poll_minutes: 90 },
  { id: 'longreads', name: 'Longreads', kind: 'rss', url: 'https://longreads.com/feed/', site: 'https://longreads.com/', topic: 'Long-form writing', essays: true, poll_minutes: 90 },
  { id: 'marginalian', name: 'The Marginalian', kind: 'rss', url: 'https://www.themarginalian.org/feed/', site: 'https://www.themarginalian.org/', topic: 'Culture & ideas', language: 'en', lane: 'human', essays: true, poll_minutes: 180 },
  { id: 'dezeen', name: 'Dezeen', kind: 'rss', url: 'https://www.dezeen.com/feed/', site: 'https://www.dezeen.com/', topic: 'Design & architecture', tier: 'flow', poll_minutes: 20 },
  { id: 'climbing', name: 'Climbing', kind: 'rss', url: 'https://www.climbing.com/feed/', site: 'https://www.climbing.com/', topic: 'Climbing & embodied life', tier: 'flow', poll_minutes: 45 },
  { id: 'open-culture', name: 'Open Culture', kind: 'rss', url: 'https://www.openculture.com/feed', site: 'https://www.openculture.com/', topic: 'Culture & learning', tier: 'flow', poll_minutes: 90 },
  { id: 'kottke', name: 'Kottke.org', kind: 'rss', url: 'https://feeds.kottke.org/main', site: 'https://kottke.org/', topic: 'Culture, design & curiosities', tier: 'flow', poll_minutes: 45 },
  // Verified high-cadence editorial sources. Item-level Human Pulse gates keep
  // general entertainment, politics, commerce, and event listings out.
  { id: 'guardian-culture', name: 'The Guardian — Culture', kind: 'rss', url: 'https://www.theguardian.com/culture/rss', site: 'https://www.theguardian.com/culture/', topic: 'Books, arts & culture', language: 'en', lane: 'human', tier: 'flow', poll_minutes: 60 },
  { id: 'designboom', name: 'designboom', kind: 'rss', url: 'https://www.designboom.com/feed/', site: 'https://www.designboom.com/', topic: 'Design, art & architecture', language: 'en', lane: 'human', tier: 'flow', poll_minutes: 60 },
  // Batch 1: each active addition fills a specific gap in the English reading.
  // The vitality budget, rather than a blind source-count cutoff, limits growth.
  { id: 'granta', name: 'Granta', kind: 'rss', url: 'https://granta.com/feed/', site: 'https://granta.com/', topic: 'Literature, memoir & reportage', lane: 'human', essays: true, poll_minutes: 480 },
  { id: 'rumpus', name: 'The Rumpus', kind: 'rss', url: 'https://therumpus.net/feed/', site: 'https://therumpus.net/', topic: 'Independent arts, essays & poetry', lane: 'human', essays: true, poll_minutes: 480 },
  { id: 'stereogum', name: 'Stereogum', kind: 'rss', url: 'https://www.stereogum.com/feed/', site: 'https://www.stereogum.com/', topic: 'Music criticism & artists', lane: 'human', essays: true, poll_minutes: 480 },
  { id: 'pudding', name: 'The Pudding', kind: 'rss', url: 'https://pudding.cool/rss.xml', site: 'https://pudding.cool/', topic: 'Visual essays, culture & design', lane: 'human', essays: true, poll_minutes: 480 },
  // Poetry is deliberately sourced from editorially selected feeds rather than
  // generic quote sites, so a poem arrives with its poet and publication.
  { id: 'poetry-daily', name: 'Poetry Daily', kind: 'rss', url: 'https://poems.com/?post_type=daily_poem&feed=rss2', site: 'https://poems.com/', topic: 'Contemporary poetry & poets', lane: 'human', essays: true, format: 'poetry', short_excerpt: true, poll_minutes: 480 },
  { id: 'adroit-journal', name: 'The Adroit Journal', kind: 'rss', url: 'https://theadroitjournal.org/feed/', site: 'https://theadroitjournal.org/', topic: 'Contemporary poetry & literary arts', lane: 'human', essays: true, format: 'poetry', short_excerpt: true, poll_minutes: 480 },
  { id: 'poetry-northwest', name: 'Poetry Northwest', kind: 'rss', url: 'https://www.poetrynw.org/feed/', site: 'https://www.poetrynw.org/', topic: 'Poetry, poets & craft', lane: 'human', essays: true, format: 'poetry', short_excerpt: true, poll_minutes: 480 },

  // Candidate feeds are deliberately collected at a 24-hour cadence for
  // Source Vitality evidence. They never enter the public Flow until reviewed.
  { id: 'atlas-obscura', name: 'Atlas Obscura', kind: 'rss', url: 'https://www.atlasobscura.com/feeds/latest', site: 'https://www.atlasobscura.com/', topic: 'Curiosity, places & cultural history', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'guernica', name: 'Guernica', kind: 'rss', url: 'https://www.guernicamag.com/feed/', site: 'https://www.guernicamag.com/', topic: 'Literary essays, fiction & interviews', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'nautilus', name: 'Nautilus', kind: 'rss', url: 'https://nautil.us/feed/', site: 'https://nautil.us/', topic: 'Ideas, science & human culture', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: '3quarks', name: '3 Quarks Daily', kind: 'rss', url: 'https://3quarksdaily.com/feed/', site: 'https://3quarksdaily.com/', topic: 'Curated arts, philosophy & science writing', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'baffler', name: 'The Baffler', kind: 'rss', url: 'https://thebaffler.com/feed/', site: 'https://thebaffler.com/', topic: 'Art, criticism & cultural essays', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'print-magazine', name: 'PRINT Magazine', kind: 'rss', url: 'https://www.printmag.com/feed/', site: 'https://www.printmag.com/', topic: 'Design, illustration & creative practice', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'orion-magazine', name: 'Orion Magazine', kind: 'rss', url: 'https://orionmagazine.org/feed/', site: 'https://orionmagazine.org/', topic: 'Nature, place & cultural essays', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'emergence-magazine', name: 'Emergence Magazine', kind: 'rss', url: 'https://emergencemagazine.org/feed/', site: 'https://emergencemagazine.org/', topic: 'Ecology, culture, film & audio essays', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  // Independently verified feeds held for Source Vitality evidence before
  // entering the live Flow. They provide music and international art coverage.
  { id: 'npr-music', name: 'NPR Music', kind: 'rss', url: 'https://feeds.npr.org/1039/rss.xml', site: 'https://www.npr.org/music/', topic: 'Music, artists & listening', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'art-newspaper', name: 'The Art Newspaper', kind: 'rss', url: 'https://www.theartnewspaper.com/rss.xml', site: 'https://www.theartnewspaper.com/', topic: 'Art, exhibitions & artists', language: 'en', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'qingshu', name: '轻书散文小站', kind: 'rss', url: 'https://qingshu.art/feed', site: 'https://qingshu.art/', topic: 'Essays & literary life', language: 'zh', lane: 'human', essays: true, poll_minutes: 480 },
  // First-party programme feeds add Chinese spoken-word and poetry context.
  // Their normal source caps still keep generic self-help material from
  // dominating the Human Pulse.
  { id: 'duzhe-podcast', name: '读者·官方播客', kind: 'rss', url: 'https://www.ximalaya.com/album/5088879.xml', site: 'https://www.duzhe.com/', topic: 'Personal essays, care & everyday life', language: 'zh', lane: 'human', essays: true, format: 'podcast', short_excerpt: true, poll_minutes: 480 },
  { id: 'here-is-poetry', name: '这里有诗', kind: 'rss', url: 'https://www.ximalaya.com/album/66643559.xml', site: 'https://www.xiaoyuzhoufm.com/', topic: 'Modern poetry, poets & readings', language: 'zh', lane: 'human', essays: true, format: 'poetry', short_excerpt: true, poll_minutes: 480 },
  // Named programmes only: each has a public, first-party RSS feed and is
  // deliberately bounded to Human Pulse rather than a whole podcast directory.
  { id: 'random-waves', name: '随机波动', kind: 'rss', url: 'https://feeds.fireside.fm/stovol/rss', site: 'https://www.stovol.com/', topic: 'Culture, books & lived ideas', language: 'zh', lane: 'human', essays: true, format: 'podcast', short_excerpt: true, poll_minutes: 180 },
  { id: 'kanlixiang-roundtable', name: '看理想·圆桌', kind: 'rss', url: 'https://api.vistopia.com.cn/rss/program/13.xml', site: 'https://www.vistopia.com.cn/', topic: 'Humanities & cultural conversation', language: 'zh', lane: 'human', tier: 'flow', format: 'podcast', short_excerpt: true, poll_minutes: 180 },
  { id: 'yixi-extratalk', name: '一席·席外话', kind: 'rss', url: 'https://feed.xyzfm.space/cp6bdgmn8wf6', site: 'https://yixi.tv/', topic: 'Creative life & conversation', language: 'zh', lane: 'human', tier: 'flow', format: 'podcast', short_excerpt: true, poll_minutes: 180 },
  { id: 'jiemian-culture-podcast', name: '界面文化·编辑部聊天室', kind: 'rss', url: 'https://feed.xyzfm.space/yngbfgflw4qk', site: 'https://www.jiemian.com/', topic: 'Culture & public life', language: 'zh', lane: 'human', tier: 'flow', format: 'podcast', short_excerpt: true, poll_minutes: 180 },
  { id: 'storyfm', name: '故事FM', kind: 'rss', url: 'https://feeds.storyfm.cn/storyfm.xml', site: 'https://storyfm.cn/', topic: 'First-person lives, work & memory', language: 'zh', lane: 'human', essays: true, format: 'podcast', short_excerpt: true, poll_minutes: 480 },
  { id: 'culture-unlimited', name: '文化有限', kind: 'rss', url: 'https://www.ximalaya.com/album/29887212.xml', site: 'https://www.ximalaya.com/album/29887212', topic: 'Books, film & cultural conversation', language: 'zh', lane: 'human', essays: true, format: 'podcast', short_excerpt: true, poll_minutes: 480 },
  // 澎湃的栏目源通过公开 RSSHub 路由提供；只选择文化和艺术栏目，
  // 不接入其综合新闻流。
  { id: 'thepaper-culture', name: '澎湃·文化课', kind: 'rss', url: 'https://rsshub.bestblogs.dev/thepaper/list/25450', site: 'https://www.thepaper.cn/', topic: 'Culture, books & creative life', language: 'zh', lane: 'human', tier: 'flow', essays: true, poll_minutes: 360 },

  // Chinese Human Pulse candidates. Traditional-script or mirror-only sources
  // are held for script, reliability, and usable-excerpt review before display.
  { id: 'famous-unknown', name: '非马非牛', kind: 'rss', url: 'https://fmfn.ink/feed/', site: 'https://fmfn.ink/', topic: 'History, culture & everyday life', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'crossing', name: '换日线 Crossing', kind: 'rss', url: 'https://crossing.cw.com.tw/rss', site: 'https://crossing.cw.com.tw/', topic: 'First-person cross-cultural life writing', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'zhang-luoyuan', name: '张落远', kind: 'rss', url: 'https://luoyuanzhang.substack.com/feed', site: 'https://luoyuanzhang.substack.com/', topic: 'Historical fiction & literary serials', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'times-culture', name: '時報文化', kind: 'rss', url: 'https://feed.firstory.me/rss/user/ckdpr5miuh40k0862l4qutz4e', site: 'https://open.firstory.me/user/ckdpr5miuh40k0862l4qutz4e', topic: 'Books, writers & local culture', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', format: 'podcast', short_excerpt: true, poll_minutes: 1440 },
  { id: 'voice-spinning-books', name: '聲紡讀書部', kind: 'rss', url: 'https://feed.firstory.me/rss/user/cmqmaai9d0ay501xd50pxddo7', site: 'https://open.firstory.me/user/cmqmaai9d0ay501xd50pxddo7', topic: 'Books, music & family memory', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', format: 'podcast', short_excerpt: true, poll_minutes: 1440 },
  { id: 'shinekid', name: 'ShineKid', kind: 'rss', url: 'https://shinekid.com/feed/', site: 'https://shinekid.com/', topic: 'Personal writing, books & film', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'east-west-tones', name: '东腔西调', kind: 'rss', url: 'https://rsshub.bestblogs.dev/xiaoyuzhou/podcast/5f72b66083c34e85dd14fde9', site: 'https://www.xiaoyuzhoufm.com/podcast/5f72b66083c34e85dd14fde9', topic: 'History, society & cultural conversation', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', format: 'podcast', short_excerpt: true, poll_minutes: 1440 },
  { id: 'wandering-notes', name: '游荡集', kind: 'rss', url: 'https://rsshub.bestblogs.dev/xiaoyuzhou/podcast/6163ca67c8c1d14e83366b31', site: 'https://www.xiaoyuzhoufm.com/podcast/6163ca67c8c1d14e83366b31', topic: 'Books, music, travel & personal essays', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', format: 'podcast', short_excerpt: true, poll_minutes: 1440 },
  { id: 'left-right', name: '忽左忽右', kind: 'rss', url: 'https://rsshub.bestblogs.dev/xiaoyuzhou/podcast/5e4ee557418a84a0466737b7', site: 'https://www.xiaoyuzhoufm.com/podcast/5e4ee557418a84a0466737b7', topic: 'History, film, literature & travel', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', format: 'podcast', short_excerpt: true, poll_minutes: 1440 },
  { id: 'east-west-voice', name: '声东击西', kind: 'rss', url: 'https://rsshub.bestblogs.dev/xiaoyuzhou/podcast/5e2831ed418a84a046231c00', site: 'https://www.xiaoyuzhoufm.com/podcast/5e2831ed418a84a046231c00', topic: 'People, work & social change', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', format: 'podcast', short_excerpt: true, poll_minutes: 1440 },
  { id: 'bie-ren-xing', name: '别任性', kind: 'rss', url: 'https://feeds.acast.com/public/shows/5e79b43429d1401a1a8c0015', site: 'https://bierenxing.podview.com/', topic: 'Gender, culture & books', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', format: 'podcast', short_excerpt: true, poll_minutes: 1440 },
  { id: 'zhaoyuan-jian', name: '昭鸢笺', kind: 'rss', url: 'https://blog.mibase.top/index.xml', site: 'https://blog.mibase.top/', topic: 'Personal essays & literary notes', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'to-the-lighthouse', name: 'To the Lighthouse', kind: 'rss', url: 'https://owlswims.com/feed', site: 'https://owlswims.com/', topic: 'Reading, essays & reviews', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'tripper-press', name: 'Tripper Press', kind: 'rss', url: 'https://tripper.press/atom.xml', site: 'https://tripper.press/', topic: 'Photography, cities & travel culture', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'thepaper-art', name: '澎湃·艺术评论', kind: 'rss', url: 'https://rsshub.bestblogs.dev/thepaper/list/25455', site: 'https://www.thepaper.cn/', topic: 'Art, exhibitions & criticism', language: 'zh', lane: 'human', tier: 'flow', essays: true, poll_minutes: 360 },
  // This publication has a strong daily editor-selected poem, but no public
  // RSS/Atom endpoint. Keep it visible for an eventual permissioned adapter;
  // it is intentionally not fetched or scraped by the collector.
  { id: 'china-poetry-network', name: '中国诗歌网·每日好诗', kind: 'reference', site: 'https://zgshige.com/mrhs/', topic: 'Original Chinese poetry', language: 'zh', lane: 'human', state: 'candidate', tier: 'candidate', state_reason: 'Daily editor-selected poems; no public machine-readable feed verified. Retained for a permissioned adapter, not scraped.' },

  // AI Wave — primary labs plus reporting and critical analysis.
  { id: 'zitron-newsletter', name: 'Ed Zitron', kind: 'rss', url: 'https://www.wheresyoured.at/rss/', site: 'https://www.wheresyoured.at/', topic: 'First-person accounts', allPosts: true },
  { id: 'rest-of-world', name: 'Rest of World', kind: 'rss', url: 'https://restofworld.org/feed/latest/', site: 'https://restofworld.org/', topic: 'Life online' },
  { id: 'creative-commons', name: 'Creative Commons', kind: 'rss', url: 'https://creativecommons.org/feed/', site: 'https://creativecommons.org/', topic: 'Writing & publishing' },
  { id: 'platformer', name: 'Platformer', kind: 'rss', url: 'https://www.platformer.news/rss/', site: 'https://www.platformer.news/', topic: 'Life online', state: 'watch', tier: 'slow', poll_minutes: 1440 },
  { id: 'mit-tech-review', name: 'MIT Technology Review', kind: 'rss', url: 'https://www.technologyreview.com/feed/', site: 'https://www.technologyreview.com/', topic: 'Life online' },
  { id: 'ai-now', name: 'AI Now Institute', kind: 'rss', url: 'https://ainowinstitute.org/feed/', site: 'https://ainowinstitute.org/', topic: 'AI & society', poll_minutes: 90, title_prefixes: ['Lawfare Daily'] },
  { id: 'deepmind', name: 'Google DeepMind', kind: 'rss', url: 'https://deepmind.com/blog/feed/basic/', site: 'https://deepmind.google/blog/', topic: 'AI research & capability', poll_minutes: 45 },
  { id: 'huggingface', name: 'Hugging Face', kind: 'rss', url: 'https://huggingface.co/blog/feed.xml', site: 'https://huggingface.co/blog', topic: 'Open AI tools & models', state: 'watch', tier: 'slow', poll_minutes: 1440 },
  { id: 'qbitai', name: '量子位', kind: 'rss', url: 'https://www.qbitai.com/feed', site: 'https://www.qbitai.com/', topic: 'AI research & industry', state: 'watch', tier: 'slow', poll_minutes: 1440 },
  { id: '404', name: '404 Media', kind: 'rss', url: 'https://www.404media.co/rss/', site: 'https://www.404media.co/', topic: 'Life online', poll_minutes: 10 },
  { id: 'techdirt', name: 'Techdirt', kind: 'rss', url: 'https://www.techdirt.com/feed/', site: 'https://www.techdirt.com/', topic: 'Life online', poll_minutes: 10 },
  // OpenAI's feed can omit its publisher-selected social image and summary.
  // This explicit opt-in permits one bounded same-site metadata preview per
  // collection, rather than turning Bond6 into an unrestricted page crawler.
  { id: 'openai-news', name: 'OpenAI News', kind: 'rss', url: 'https://openai.com/news/rss.xml', site: 'https://openai.com/news/', topic: 'AI systems & releases', article_preview: true, poll_minutes: 30 },
  { id: 'google-ai', name: 'Google AI', kind: 'rss', url: 'https://blog.google/technology/ai/rss/', site: 'https://blog.google/technology/ai/', topic: 'AI systems & research', poll_minutes: 30 },
  { id: 'ieee-ai', name: 'IEEE Spectrum — AI', kind: 'rss', url: 'https://spectrum.ieee.org/feeds/topic/artificial-intelligence.rss', site: 'https://spectrum.ieee.org/artificial-intelligence/', topic: 'AI research & society', poll_minutes: 45 },
  { id: 'noema', name: 'Noema', kind: 'rss', url: 'https://www.noemamag.com/feed/', site: 'https://www.noemamag.com/', topic: 'Technology & society', essays: true, poll_minutes: 90 },
  { id: 'techcrunch-ai', name: 'TechCrunch — AI', kind: 'rss', url: 'https://techcrunch.com/category/artificial-intelligence/feed/', site: 'https://techcrunch.com/category/artificial-intelligence/', topic: 'AI industry & impact', tier: 'flow', poll_minutes: 20 },
  { id: 'verge-ai', name: 'The Verge — AI', kind: 'rss', url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml', site: 'https://www.theverge.com/ai-artificial-intelligence/', topic: 'AI & public life', tier: 'flow', poll_minutes: 20 },
  { id: 'the-decoder', name: 'The Decoder', kind: 'rss', url: 'https://the-decoder.com/feed/', site: 'https://the-decoder.com/', topic: 'AI development & impact', tier: 'flow', poll_minutes: 30 },
  { id: 'ai-snake-oil', name: 'AI Snake Oil', kind: 'rss', url: 'https://www.aisnakeoil.com/feed', site: 'https://www.aisnakeoil.com/', topic: 'AI evidence & impact', poll_minutes: 90 },
  { id: 'import-ai', name: 'Import AI', kind: 'rss', url: 'https://jack-clark.net/feed/', site: 'https://jack-clark.net/', topic: 'AI research, policy & field direction', lane: 'ai', essays: true, poll_minutes: 480 },
  // Quanta brings independently reported mathematics and computer-science
  // breakthroughs into AI Wave, including formal-verification milestones.
  // Its item-level lane gate still excludes unrelated science coverage.
  { id: 'quanta', name: 'Quanta Magazine', kind: 'rss', url: 'https://www.quantamagazine.org/feed/', site: 'https://www.quantamagazine.org/', topic: 'Mathematics, computation & AI', lane: 'ai', coverage_role: 'independent-verification', essays: true, poll_minutes: 45 },

  // AI candidates diversify the research and practitioner perspective without
  // displacing the proven live catalogue before they earn a review.
  { id: 'last-week-in-ai', name: 'Last Week in AI', kind: 'rss', url: 'https://lastweekin.ai/feed', site: 'https://lastweekin.ai/', topic: 'AI news, research & policy roundup', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'tldr-ai', name: 'TLDR AI', kind: 'rss', url: 'https://tldr.tech/api/rss/ai', site: 'https://tldr.tech/ai', topic: 'AI releases, tools & research links', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'bair', name: 'BAIR Blog', kind: 'rss', url: 'https://bair.berkeley.edu/blog/feed.xml', site: 'https://bair.berkeley.edu/blog/', topic: 'AI research written by researchers', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'microsoft-research', name: 'Microsoft Research Blog', kind: 'rss', url: 'https://www.microsoft.com/en-us/research/feed/', site: 'https://www.microsoft.com/en-us/research/blog/', topic: 'Industrial research, AI & systems', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'one-useful-thing', name: 'One Useful Thing', kind: 'rss', url: 'https://www.oneusefulthing.org/feed', site: 'https://www.oneusefulthing.org/', topic: 'AI at work, education & everyday practice', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'exponential-view', name: 'Exponential View', kind: 'rss', url: 'https://www.exponentialview.co/feed', site: 'https://www.exponentialview.co/', topic: 'AI strategy, economics & infrastructure', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'epoch-ai', name: 'Epoch AI', kind: 'rss', url: 'https://epochai.substack.com/feed', site: 'https://epoch.ai/', topic: 'AI progress, compute & forecasts', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'interconnects', name: 'Interconnects', kind: 'rss', url: 'https://www.interconnects.ai/feed', site: 'https://www.interconnects.ai/', topic: 'Frontier models, open AI & engineering', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'simon-willison', name: 'Simon Willison’s Weblog', kind: 'rss', url: 'https://simonwillison.net/atom/everything/', site: 'https://simonwillison.net/', topic: 'Hands-on LLMs, coding agents & tools', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'latent-space', name: 'Latent Space', kind: 'rss', url: 'https://www.latent.space/feed', site: 'https://www.latent.space/', topic: 'AI engineering & agent infrastructure', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'sakana-ai', name: 'Sakana AI Blog', kind: 'rss', url: 'https://sakana.ai/feed.xml', site: 'https://sakana.ai/', topic: 'AI research, world models & physical AI', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'venturebeat-ai', name: 'VentureBeat — AI', kind: 'rss', url: 'https://venturebeat.com/category/ai/feed/', site: 'https://venturebeat.com/category/ai/', topic: 'AI industry & enterprise adoption', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  // Broad science coverage is deliberately a candidate first. Its signals
  // will show whether it contributes enough AI-and-people reporting without
  // flooding the Flow with general science news.
  { id: 'science-news', name: 'Science News', kind: 'rss', url: 'https://www.sciencenews.org/feed', site: 'https://www.sciencenews.org/', topic: 'Science, research & AI impacts', language: 'en', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  // Independent organisations with working first-party feeds. They begin as
  // candidates so Source Discovery can measure both editorial fit and how
  // quickly they surface consequential AI-and-people stories.
  { id: 'data-society', name: 'Data & Society', kind: 'rss', url: 'https://datasociety.net/feed/', site: 'https://datasociety.net/', topic: 'AI, work, communities & public life', language: 'en', lane: 'ai', coverage_role: 'human-impact', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'algorithmwatch', name: 'AlgorithmWatch', kind: 'rss', url: 'https://algorithmwatch.org/en/feed/', site: 'https://algorithmwatch.org/en/', topic: 'Algorithmic systems & lived consequences', language: 'en', lane: 'ai', coverage_role: 'human-impact', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },
  { id: 'ada-lovelace', name: 'Ada Lovelace Institute', kind: 'rss', url: 'https://www.adalovelaceinstitute.org/feed/', site: 'https://www.adalovelaceinstitute.org/', topic: 'AI, data & society', language: 'en', lane: 'ai', coverage_role: 'human-impact', state: 'candidate', tier: 'candidate', essays: true, poll_minutes: 1440 },

  // Active Chinese AI reporting stays inside the Chinese-language cap. Strict
  // item-level AI signals still exclude general technology and commerce news.
  { id: 'huxiu', name: '虎嗅', kind: 'rss', url: 'https://rss.huxiu.com/', site: 'https://www.huxiu.com/', topic: 'AI industry, products & society', language: 'zh', lane: 'ai', poll_minutes: 480 },
  { id: 'tmtpost', name: '钛媒体', kind: 'rss', url: 'https://www.tmtpost.com/feed', site: 'https://www.tmtpost.com/', topic: 'AI industry, hardware & public impact', language: 'zh', lane: 'ai', poll_minutes: 480 },
  { id: 'solidot', name: '奇客 Solidot', kind: 'rss', url: 'https://www.solidot.org/index.rss', site: 'https://www.solidot.org/', topic: 'AI research, open source & infrastructure', language: 'zh', lane: 'ai', poll_minutes: 480 },
  { id: 'ithome', name: 'IT之家', kind: 'rss', url: 'https://www.ithome.com/rss/', site: 'https://www.ithome.com/', topic: 'AI products, models & industry', language: 'zh', lane: 'ai', poll_minutes: 480 },
  { id: 'aigc-weekly', name: 'AIGC Weekly', kind: 'rss', url: 'https://quaily.com/op7418/feed/atom', site: 'https://quaily.com/op7418', topic: 'Generative AI products & Chinese industry', language: 'zh', lane: 'ai', essays: true, state: 'watch', tier: 'slow', poll_minutes: 1440 },
  { id: 'chinaz-ai', name: '站长之家', kind: 'rss', url: 'https://app.chinaz.com/?app=rss', site: 'https://www.chinaz.com/', topic: 'AI products, models & internet change', language: 'zh', lane: 'ai', poll_minutes: 480 },

  { id: 'infoq-recommend', name: 'InfoQ 推荐', kind: 'rss', url: 'https://plink.anyfeeder.com/infoq/recommend', site: 'https://www.infoq.cn/', topic: 'Enterprise AI & technical practice', language: 'zh', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'jiqizhixin', name: '机器之心', kind: 'rss', url: 'https://wechat2rss.bestblogs.dev/feed/8d97af31b0de9e48da74558af128a4673d78c9a3.xml', site: 'https://www.jiqizhixin.com/', topic: 'AI research & industry', language: 'zh', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'ai-era', name: '新智元', kind: 'rss', url: 'https://wechat2rss.xlab.app/feed/ede30346413ea70dbef5d485ea5cbb95cca446e7.xml', site: 'https://www.ai-era.com/', topic: 'AI models, embodied systems & industry', language: 'zh', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'geekpark', name: '极客公园', kind: 'rss', url: 'https://wechat2rss.xlab.app/feed/1a5aec98e71c707c8ca092bc2c255b9d4bac477d.xml', site: 'https://www.geekpark.net/', topic: 'AI innovation, products & public life', language: 'zh', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: '36kr', name: '36氪', kind: 'rss', url: 'https://36kr.com/feed', site: 'https://36kr.com/', topic: 'AI startups, products & industry', language: 'zh', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
  { id: 'landian-news', name: '蓝点网', kind: 'rss', url: 'https://www.landiannews.com/feed', site: 'https://www.landiannews.com/', topic: 'AI tools, software & digital systems', language: 'zh', lane: 'ai', state: 'candidate', tier: 'candidate', poll_minutes: 1440 },
];

export const essaySources = sources.filter(source => source.essays).map(source => source.name);
export const essaySourceParams = essaySources.map(() => '?').join(', ');
export const ESSAY_DAYS = 30;

// Archived sources remain first-class catalogue records. They are not polled
// or displayed, but retain a name, address and explicit reason so the source
// list can be reconsidered without having to rediscover prior work.
export const archivedSources = [
  { id: 'ifanr', name: '爱范儿', kind: 'rss', url: 'https://www.ifanr.com/feed', site: 'https://www.ifanr.com/', topic: 'AI, products & digital life', language: 'zh', state: 'retired', state_reason: 'Broad feed repeatedly contributed car-show promotions and device reviews; reconsider a reliable AI-specific feed in future.' },
  { id: 'gcores', name: '机核', kind: 'rss', url: 'https://www.gcores.com/rss', site: 'https://www.gcores.com/', topic: 'Creative Practice', language: 'zh', state: 'retired', state_reason: 'High gaming-news volume did not sustain enough Human Pulse material; retain for a later, more narrowly scoped gaming review.' },
  { id: 'chuapp', name: '触乐', kind: 'rss', url: 'https://www.chuapp.com/feed', site: 'https://www.chuapp.com/', topic: 'Creative Practice', language: 'zh', state: 'retired', state_reason: 'Broad game-news mix pulled the Chinese Human Pulse away from culture and first-person creative work; eligible for future topic-scoped reconsideration.' },
  { id: 'outside', name: 'Outside', kind: 'rss', url: 'https://www.outsideonline.com/feed/', site: 'https://www.outsideonline.com/', topic: 'Outdoor life & endurance', language: 'en', state: 'retired', state_reason: 'Broad lifestyle and utility coverage was not a dependable fit for Bond6’s personal, embodied-story standard.' },
  { id: 'mooool', name: 'mooool 木藕设计网', kind: 'rss', url: 'https://mooool.com/feed', site: 'https://mooool.com/', topic: 'Design & architecture', language: 'zh', state: 'retired', state_reason: 'Property and commercial architecture promotion outweighed independent art and design coverage.' },
  { id: 'appleton-social', name: 'Maggie Appleton · Bluesky', kind: 'bluesky', handle: 'maggieappleton.com', site: 'https://bsky.app/profile/maggieappleton.com', topic: 'Creative Practice', language: 'en', state: 'retired', state_reason: 'Direct social collection was retired after duplicate linked articles and unreliable post headlines; the first-party RSS source remains active.' },
  { id: 'dash-social', name: 'Anil Dash · Bluesky', kind: 'bluesky', handle: 'anildash.com', site: 'https://bsky.app/profile/anildash.com', topic: 'Life online', language: 'en', state: 'retired', state_reason: 'Direct social collection was retired after duplicate linked articles and unreliable post headlines; the first-party RSS source remains active.' },
  { id: 'markup-social', name: 'The Markup · Bluesky', kind: 'bluesky', handle: 'themarkup.org', site: 'https://bsky.app/profile/themarkup.org', topic: 'Life online', language: 'en', state: 'retired', state_reason: 'Retained as a historical social source after linked reporting repeatedly duplicated publisher feeds; may return as a tightly scoped discussion source.' },
  { id: 'eff-social', name: 'Electronic Frontier Foundation · Bluesky', kind: 'bluesky', handle: 'eff.org', site: 'https://bsky.app/profile/eff.org', topic: 'Life online', language: 'en', state: 'retired', state_reason: 'Retained as a historical social source after linked reporting repeatedly duplicated publisher feeds; may return as a tightly scoped discussion source.' },
  { id: 'doctorow-social', name: 'Cory Doctorow · Bluesky', kind: 'bluesky', handle: 'doctorow.pluralistic.net', site: 'https://bsky.app/profile/doctorow.pluralistic.net', topic: 'Writing & publishing', language: 'en', state: 'retired', state_reason: 'Direct social collection was retired because display-name and link-preview artefacts weakened card quality; the author can be reconsidered through a clean first-party feed.' },
  { id: 'nieman-social', name: 'Nieman Lab · Bluesky', kind: 'bluesky', handle: 'niemanlab.org', site: 'https://bsky.app/profile/niemanlab.org', topic: 'Writing & publishing', language: 'en', state: 'retired', state_reason: 'Retained as a historical social source after linked reporting repeatedly duplicated publisher feeds; may return as a tightly scoped discussion source.' },
  { id: '404-social', name: '404 Media · Bluesky', kind: 'bluesky', handle: '404media.co', site: 'https://bsky.app/profile/404media.co', topic: 'Life online', language: 'en', state: 'retired', state_reason: 'Direct social collection was retired after duplicate linked articles; the first-party RSS source remains active.' },
  { id: 'ed-social', name: 'Ed Zitron · Bluesky', kind: 'bluesky', handle: 'edzitron.com', site: 'https://bsky.app/profile/edzitron.com', topic: 'First-person accounts', language: 'en', state: 'retired', state_reason: 'Direct social collection was retired after duplicate linked articles and truncated social-card text; the newsletter RSS source remains active.' }
];

// Used to hide still-retained historical cards immediately, without deleting
// their source attribution or edition snapshots.
export const retiredSourceIds = new Set(archivedSources.map(source=>source.id));
