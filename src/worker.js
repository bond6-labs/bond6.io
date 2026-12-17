import { collect, prune } from './ingest.js';
import { publishingStep } from './publishing.js';
import { locale, html, esc } from './render.js';
import { home, dailyPage, bondPage, about, sourcesPage, subscribe, savedPage, legacyEditions, archiveBondRoutes } from './pages.js';
import { classify, conversationTopics, dayKey, publicExcerpt, restrictedStory } from './content.js';
import { sources, retiredSourceIds } from './sources.js';
import { CACHE_CONTROL, MAX_EVENT_BODY_BYTES, MAX_QUERY_LENGTH, SOURCE_EVALUATION_HOUR_UTC, SOURCE_EVALUATION_MINUTE_UTC } from './config.js';
import { scoreRhythmBacklog } from './rhythm.js';
import { ensureSourceCatalogue, evaluateSourceVitality } from './source-vitality.js';
import {subscribeRequest,confirmation,unsubscribe,digestStep,pruneEmailData} from './newsletter.js';
import {privacyPage,disclaimerPage} from './legal.js';

const xml=value=>esc(String(value??'').replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,''));
async function rss(env,v) {
  const kind=v.url.searchParams.get('kind')??'live', lane=v.url.searchParams.get('lane');
  if (!['live','daily','bond'].includes(kind)||(lane&&!['human','ai'].includes(lane))) return new Response('Unknown feed filter',{status:400});
  const kindLabel=kind==='daily'?v.say('Daily picks','每日精选'):kind==='bond'?v.t('Bonding'):v.say('Latest','最新');
  let items=[];
  if (kind==='live') {
    const [{results},{results:catalogue}]=await Promise.all([
      env.DB.prepare(`SELECT * FROM stories WHERE lane IS NOT NULL AND original_lang=? ${lane?'AND lane=?':''} ORDER BY discovered_at DESC,url DESC LIMIT 50`).bind(v.zh?'zh':'en',...(lane?[lane]:[])).all(),
      env.DB.prepare('SELECT id,state,language FROM source_catalogue').all()
    ]);
    const catalogueBySource=new Map(catalogue.map(source=>[source.id,source]));
    const originalLanguage=v.zh?'zh':'en';
    items=results.filter(s=>{const source=catalogueBySource.get(s.source_id);return !retiredSourceIds.has(s.source_id)&&!['paused','retired'].includes(source?.state)&&(!source||source.language===originalLanguage)&&classify(s.title??'',s.excerpt??'',sources.find(candidate=>candidate.id===s.source_id)).lane===s.lane;})
      .map(s=>({title:s.title,link:s.url,id:s.url,date:s.original_published_at,author:s.author,description:restrictedStory(s)?v.say('Subscription required. Read at the original source.','订阅内容，请前往原站阅读。'):publicExcerpt(s.excerpt||s.source),category:s.subject}));
  } else {
    const {results}=await env.DB.prepare('SELECT * FROM editions WHERE kind=? ORDER BY edition_date DESC LIMIT 50').bind(kind).all();
    const editions=results.map(r=>({...JSON.parse(r.snapshot),published:r.published_at}));
    if (kind==='bond') editions.push(...legacyEditions);
    items=editions.slice(0,50).flatMap(e=>{
      if(kind==='bond') return e.stories?.every(s=>s.original_lang===(v.zh?'zh':'en')) ? [{title:(v.zh?e.zh:e.en).title,link:'https://bond6.io'+v.local('/bonding/'+e.id),id:'bond:'+e.id,date:e.published??Date.parse(e.date+'T12:00Z'),description:(v.zh?e.zh:e.en).note,author:'Bond6',category:'bond'}] : [];
      return e.stories.filter(s=>(!lane||s.lane===lane)&&s.original_lang===(v.zh?'zh':'en')).map(s=>({title:s.title,link:'https://bond6.io'+v.local('/edit/'+e.id)+'#story-'+s.content_hash.slice(0,12),id:'daily:'+e.id+':'+s.url,date:e.published,author:s.author??s.source,description:s.source,category:s.subject}));
    }).slice(0,50);
  }
  const built=Math.max(Date.now(),...items.map(item=>Number(item.date)||0));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>${xml(v.t('The Bond6 Flow'))} · ${xml(kindLabel)}${lane?' · '+xml(v.t(lane==='human'?'Human Pulse':'AI Wave')):''}</title><link>https://bond6.io${v.local('/')}</link><description>${xml(v.t('New writing on culture, creative work, and life with AI.'))}</description><language>${v.lang}</language><lastBuildDate>${new Date(built).toUTCString()}</lastBuildDate><atom:link href="${xml('https://bond6.io'+v.url.pathname+v.url.search)}" rel="self" type="application/rss+xml"/>${items.map(i=>`<item><title>${xml(i.title)}</title><link>${xml(i.link)}</link><guid isPermaLink="false">${xml(i.id)}</guid>${i.date?`<pubDate>${new Date(i.date).toUTCString()}</pubDate>`:''}${i.author?`<dc:creator>${xml(i.author)}</dc:creator>`:''}${i.category?`<category>${xml(i.category)}</category>`:''}<description>${xml(i.description)}</description></item>`).join('')}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8','Cache-Control':CACHE_CONTROL.public}});
}
async function sitemap(env) {
  const {results}=await env.DB.prepare('SELECT id,kind FROM editions ORDER BY edition_date DESC LIMIT 100').all();
  const paths=['/','/about','/privacy','/disclaimer','/sources','/subscribe','/edit','/bonding',...results.map(e=>(e.kind==='daily'?'/edit/':'/bonding/')+e.id),...legacyEditions.map(e=>'/bonding/'+e.id)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.flatMap(p=>[p,'/zh'+p]).map(p=>`<url><loc>https://bond6.io${xml(p)}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':CACHE_CONTROL.public}});
}
export async function event(request,env,now=Date.now()) {
  const origin=new URL(request.url).origin;
  if (request.headers.get('origin')!==origin || request.headers.get('sec-fetch-site')==='cross-site') return new Response(null,{status:403});
  if (!request.headers.get('content-type')?.startsWith('application/json') || Number(request.headers.get('content-length')??0)>MAX_EVENT_BODY_BYTES) return new Response(null,{status:400});
  const reader=request.body?.getReader();
  if(!reader) return new Response(null,{status:400});
  let bytes=0,body='';const decoder=new TextDecoder();
  for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.length;if(bytes>MAX_EVENT_BODY_BYTES){await reader.cancel();return new Response(null,{status:413});}body+=decoder.decode(value,{stream:true});}
  let name; try{name=JSON.parse(body).event;}catch{return new Response(null,{status:400});}
  const validFocus=typeof name==='string'&&name.startsWith('focus:')&&conversationTopics.some(topic=>topic.key===name.slice(6));
  if(!['visit','return','edition','original','save','share'].includes(name)&&!validFocus) return new Response(null,{status:400});
  await env.DB.prepare(`INSERT INTO metrics(day,event,count) VALUES(?,?,1) ON CONFLICT(day,event) DO UPDATE SET count=count+1 WHERE count<10000`).bind(dayKey(now),name).run();
  return new Response(null,{status:204,headers:{'Cache-Control':CACHE_CONTROL.none}});
}
async function route(request,env,v) {
  const path=v.path;
  if(path==='/') {
    // Older Focusing links used the homepage with a signal parameter. Give
    // them a stable, named destination rather than a one-column archive view.
    if (v.url.searchParams.has('signal')) { const destination=new URL(request.url); destination.pathname=v.local('/focusing'); return Response.redirect(destination,301); }
    return home(env,v);
  }
  if(path==='/trending') { const destination=new URL(request.url); destination.pathname=v.local('/focusing'); return Response.redirect(destination,301); }
  if(path==='/focusing')return home(env,v,{trending:true});
  if(path==='/bond') { const destination=new URL(request.url); destination.pathname=v.local('/bonding'); return Response.redirect(destination,301); }
  if(/^\/bond\/[a-z0-9-]+$/.test(path)) { const destination=new URL(request.url); destination.pathname=v.local('/bonding/'+path.slice(6)); return Response.redirect(destination,301); }
  if(path==='/bonding')return bondPage(env,v);
  if(/^\/bonding\/[a-z0-9-]+$/.test(path))return bondPage(env,v,path.slice(9));
  if(path==='/edit')return dailyPage(env,v);
  if(/^\/edit\/\d{4}-\d{2}-\d{2}$/.test(path))return dailyPage(env,v,path.slice(6));
  if(path==='/saved')return savedPage(v);
  if(path==='/about')return about(v);
  if(path==='/privacy')return privacyPage(v);
  if(path==='/disclaimer')return disclaimerPage(v);
  if(path==='/about.html')return Response.redirect(new URL(v.local('/about'),v.url),301);
  if(path==='/sources')return sourcesPage(env,v);
  if(path==='/subscribe')return subscribe(env,v);
  if(path==='/feed.xml')return rss(env,v);
  if(path==='/sitemap.xml')return sitemap(env);
  return html(v,v.t('Page unavailable'),`<p class="notice"><a href="${v.local('/')}">${v.t('Go to homepage')}</a></p>`,{status:404});
}
export default {
  async fetch(request,env,ctx) {
    const url=new URL(request.url),v=locale(url);v.release=env.BUILD_VERSION??'local';v.emailEnabled=env.EMAIL_SUBSCRIPTIONS==='true'&&!!env.RESEND_API_KEY&&!!env.EMAIL_TOKEN_SECRET;
    if(url.pathname==='/email/subscribe'&&request.method==='POST')return subscribeRequest(request,env);
    if(url.pathname==='/email/confirm'&&['GET','POST'].includes(request.method))return confirmation(request,env);
    if(url.pathname==='/email/unsubscribe'&&['GET','POST'].includes(request.method))return unsubscribe(request,env);
    if(url.pathname==='/events'&&request.method==='POST')return event(request,env).catch(error=>{
      console.error('Event recording failed',{message:error.message,stack:error.stack,timestamp:Date.now()});
      return new Response(null,{status:503});
    });
    if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
    if(url.search.length>MAX_QUERY_LENGTH)return new Response('Query too long',{status:400});
    // Tracking parameters do not change page content. Redirect before rendering
    // so arbitrary campaign values cannot create unlimited expensive cache keys.
    if(!url.pathname.startsWith('/email/')) {
      const clean=new URL(url);let changed=false;
      for(const key of [...clean.searchParams.keys()])if(/^utm_|^(fbclid|gclid|mc_cid|mc_eid)$/i.test(key)){clean.searchParams.delete(key);changed=true;}
      if(changed)return Response.redirect(clean,302);
    }
    if(url.pathname==='/healthz'){
      let response;
      try {await env.DB.prepare('SELECT 1 AS ok').first();response=Response.json({ok:true,release:v.release},{headers:{'Cache-Control':CACHE_CONTROL.none,'CDN-Cache-Control':CACHE_CONTROL.none}});}
      catch(error){console.error('Health check failed',{message:error.message,stack:error.stack,timestamp:Date.now()});response=Response.json({ok:false,release:v.release},{status:503,headers:{'Cache-Control':CACHE_CONTROL.none,'CDN-Cache-Control':CACHE_CONTROL.none}});}
      response.headers.set('X-Bond6-Release',v.release);return request.method==='HEAD'?new Response(null,{status:response.status,headers:response.headers}):response;
    }
    const cacheable=request.method==='GET'&&!url.searchParams.has('q')&&typeof caches!=='undefined';
    const cache=cacheable?caches.default:null;
    // A release-specific edge key makes every deploy immediately coherent even
    // when an older page response is still retained at a Cloudflare edge.
    const cacheUrl=new URL(url);cacheUrl.searchParams.set('__bond6_release',v.release);
    const cacheKey=cacheable?new Request(cacheUrl,{method:'GET'}):null;
    const snapshotUrl=new URL(url);snapshotUrl.searchParams.set('__bond6_snapshot','1');
    const snapshotKey=cacheable?new Request(snapshotUrl,{method:'GET'}):null;
    if(cacheKey){const cached=await cache.match(cacheKey);if(cached){const headers=new Headers(cached.headers);headers.set('Cache-Control',CACHE_CONTROL.public);headers.set('CDN-Cache-Control',CACHE_CONTROL.public);return new Response(cached.body,{status:cached.status,statusText:cached.statusText,headers});}}
    let response,staleSnapshot=false;
    try {response=await route(request,env,v);}catch(error){
      console.error('Page query failed',{message:error.message,stack:error.stack,path:v.path,timestamp:Date.now()});
      const snapshot=snapshotKey?await cache.match(snapshotKey):null;
      if(snapshot){const headers=new Headers(snapshot.headers);headers.set('Cache-Control',CACHE_CONTROL.none);headers.set('CDN-Cache-Control',CACHE_CONTROL.none);headers.set('X-Bond6-Snapshot','stale');response=new Response(snapshot.body,{status:200,headers});staleSnapshot=true;}
      else response=html(v,v.t('Feed unavailable'),`<p class="notice">${v.t('The feed is temporarily unavailable. Please try again shortly.')}</p>`,{status:503});
    }
    // Redirect responses expose immutable headers in some runtimes, so create
    // a mutable response wrapper before adding the release marker.
    const responseHeaders=new Headers(response.headers);responseHeaders.set('X-Bond6-Release',v.release);
    response=new Response(response.body,{status:response.status,statusText:response.statusText,headers:responseHeaders});
    if(cacheKey&&response.ok&&!staleSnapshot){
      const snapshotHeaders=new Headers(response.headers);snapshotHeaders.set('Cache-Control','public, max-age=86400');snapshotHeaders.set('CDN-Cache-Control','public, max-age=86400');
      const snapshot=new Response(response.clone().body,{status:response.status,statusText:response.statusText,headers:snapshotHeaders});
      // Keep browser freshness at 60 seconds, but share public pages at each
      // edge for five minutes to reduce repeated D1 work during crawler bursts.
      const edgeHeaders=new Headers(response.headers);edgeHeaders.set('Cache-Control','public, max-age=300');edgeHeaders.set('CDN-Cache-Control','public, max-age=300');
      const edgeResponse=new Response(response.clone().body,{status:response.status,statusText:response.statusText,headers:edgeHeaders});
      ctx?.waitUntil?.(Promise.all([cache.put(cacheKey,edgeResponse),cache.put(snapshotKey,snapshot)]));
    }
    return request.method==='HEAD'?new Response(null,{status:response.status,headers:response.headers}):response;
  },
  scheduled(controller,env,ctx) {
    ctx.waitUntil((async()=>{
      const now=controller.scheduledTime,minute=new Date(now).getUTCMinutes();
      if(env.EMAIL_DIGESTS==='true'&&new Date(now).getUTCHours()===12){await digestStep(env,now);return;}
      await ensureSourceCatalogue(env.DB,now);
      if(new Date(now).getUTCHours()===0&&minute===45){await archiveBondRoutes(env.DB,now);return;}
      // Five-minute scheduling leaves room under D1's free read allowance.
      // Fresh sources are still prioritised by their individual due times.
      if(new Date(now).getUTCHours()===SOURCE_EVALUATION_HOUR_UTC&&minute===SOURCE_EVALUATION_MINUTE_UTC){await evaluateSourceVitality(env.DB,now);return;}
      if(new Date(now).getUTCHours()===0&&minute===55){await prune(env,now);await pruneEmailData(env.DB,now);return;}
      const worked=await publishingStep(env,now);
      if(!worked){await collect(env,now);if(minute===0)await scoreRhythmBacklog(env.DB,now);}
    })().catch(error=>console.error('Scheduled work failed',{message:error.message,stack:error.stack,timestamp:Date.now()})));
  }
};
