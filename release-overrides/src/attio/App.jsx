import {ArrowRight, ArrowUpRight, Plus, Play, Mail, Copy, Check, Menu, X} from 'lucide-react';
import {observeSize} from './observeSize.js';
import ProductShowcase from './ProductShowcase.jsx';
import ProductHuntAward from './ProductHuntAward.jsx';
import React, {useEffect, useRef, useState} from 'react';
import {siteContent, links} from '../content-option-b.js';

const ids = ['hemory','typeless','jll'];
const captions = {
  zh: {
    nav: ['精选案例','独立作品','工作经历','关于我'],
    eyebrow:'AI 产品用户增长 · 全球 GTM',
    headline:<>我是肖扬，<br/>做 AI 产品的<span className="mobile-break"/>用户洞察与增长。</>,
    intro:'在 Hemory 做用户研究与 GTM，在 Typeless 参与全球创作者增长。也独立开发工具，把研究和日常工作连接起来。',
    primary:'查看工作案例',secondary:'查看简历',available:'2027 届 · 寻找 AI 产品增长机会',
    tabs:['Hemory · 用户洞察','Typeless · 创作者增长','JLL · 企业产品'],
    panelTitles:['从 313 条用户信号中，梳理产品与 GTM 方向。','参与 Typeless 的全球创作者合作与内容增长。','用行业数据与客户访谈，支持企业产品增长。'],
    panelCopy:['为 Hemory 搭建研究与 GTM 决策链，让零散反馈成为有依据的产品与市场判断。','在 Typeless 连接创作者、内容策略与协作流程，参与推动全球用户增长。','在 JLL 将本地行业数据、客户访谈和内容获客连接起来，推动产品采用与留存。'],
    panelLabels:[['313','经核验信号','12','核心问题'],['500+','月度合作视频','1 亿+','合作内容播放'],['50+','企业客户访谈','300+','高意向试用申请']],
    panelFoot:['研究阶段快照 · 人工核验与去重','团队与创作者合作成果','项目记录 · B2B 产品增长'],
    details:'查看完整案例', selected:'工作案例',caseTitle:'三段核心实践',caseIntro:'三个 AI 产品场景，三种增长问题。每个案例都说明我的角色、关键行动与成果归属。',
    caseShort:['用户洞察 → GTM 决策','Creator 合作 → 规模化增长','行业数据 → 产品采用'],
    role:'我的角色',read:'阅读案例',collapse:'收起案例',result:'成果与证据',
    projects:'独立项目',projectTitle:'我自己做的三个工具',projectIntro:'三个独立构思、研究、设计与开发的增长工具。点击即可体验。',open:'打开项目',
    journey:'工作经历',journeyTitle:'从企业实践到 AI 产品',journeyIntro:'最近的经历在前。',
    about:'关于我',aboutTitle:'从商业心理学，到 AI 伦理与社会',education:'教育背景',location:'香港 / 深圳',profile:'肖扬 / Shawn Xiao',
    contact:'联系',contactTitle:'期待认识你。',contactCopy:'欢迎交流 AI 产品增长、全球 GTM 与用户洞察相关机会。',
    copy:'复制邮箱',copied:'已复制邮箱',failed:'暂时无法复制，请选中邮箱手动复制。',footer:'用户洞察 · 产品实践 · 全球增长',menu:'打开导航',closeMenu:'关闭导航',companies:'工作经历',evidence:'公开内容证据',method:'我的工作方式',methods:['从真实问题出发','把判断变成行动','让结果回到系统'],methodCopy:['倾听用户，核验信号，识别值得解决的问题。','连接内容、渠道与产品，用实践检验假设。','复盘表现，把有效方法沉淀成可重复的流程。']
  },
  en: {
    nav:['Selected work','Independent builds','Experience','About'],eyebrow:'AI PRODUCT GROWTH · GLOBAL GTM',
    headline:<>I’m Shawn.<br/>I work on AI product growth.</>,
    intro:'User research and GTM at Hemory. Global creator growth at Typeless. I also build tools that connect research with everyday work.',
    primary:'Explore my work',secondary:'View résumé',available:'Class of 2027 · Open to AI growth roles',
    tabs:['User insight & GTM','Creator growth','B2B AI products'],
    panelTitles:['Turn real user problems into the next product decision.','Turn effective content into repeatable growth.','Connect trusted data to lasting product adoption.'],
    panelCopy:['Built a research-to-GTM decision chain for Hemory, connecting fragmented feedback to grounded product and market choices.','Connected creator partnerships, content strategy and operating workflows at Typeless to support global user growth.','Connected local industry data, customer research and content acquisition at JLL to improve adoption and retention.'],
    panelLabels:[['313','Verified signals','12','Problem themes'],['500+','Monthly creator videos','100M+','Collaborative views'],['50+','Customer interviews','300+','High-intent trial requests']],
    panelFoot:['Research-stage snapshot · Verified and deduplicated','Team and creator collaboration outcomes','Project records · B2B product growth'],
    details:'Explore the case',selected:'CASE STUDIES',caseTitle:'Selected work',caseIntro:'Three AI products, three growth challenges. Each case makes my role, decisions and ownership clear.',caseShort:['User insight → GTM decisions','Creator partnerships → Scalable growth','Domain data → Product adoption'],role:'My role',read:'Read case study',collapse:'Close case study',result:'Outcomes & evidence',
    projects:'BUILT INDEPENDENTLY',projectTitle:'Three tools I built',projectIntro:'Three growth tools I independently conceived, researched, designed and built. Open them to explore.',open:'Open project',
    journey:'EXPERIENCE',journeyTitle:'My experience',journeyIntro:'Five teams. Connecting people, products and growth.',
    about:'ABOUT ME',aboutTitle:'From business psychology to AI ethics',education:'Education',location:'Hong Kong / Shenzhen',profile:'Shawn Xiao / 肖扬',
    contact:'LET’S CONNECT',contactTitle:'Let’s talk.',contactCopy:'Let’s talk about AI product growth, global GTM and user insight.',copy:'Copy email',copied:'Email copied',failed:'Copy unavailable. Please select the email to copy it manually.',footer:'User insight · Product craft · Global growth',menu:'Open navigation',closeMenu:'Close navigation',companies:'Experience with',evidence:'Public content evidence',method:'How I work',methods:['Start with real problems','Turn judgment into action','Build a learning system'],methodCopy:['Listen, verify signals and identify problems worth solving.','Connect content, channels and product to test the hypothesis.','Review outcomes and turn effective methods into repeatable workflows.']
  }
};
function Icon({name='arrow', ...props}) {
 const Component={arrow:ArrowRight,external:ArrowUpRight,plus:Plus,mail:Mail,copy:Copy,check:Check,menu:Menu,close:X}[name] || ArrowRight;
 return <Component size={18} strokeWidth={1.5} aria-hidden="true" {...props}/>;
}
function Logo({id}){return <span className={`company-logo logo-${id}`}><img src={`/assets/logos/${id}-logo.${id==='typeless'?'png':'svg'}`} alt={id==='hemory'?'Hemory':id==='jll'?'JLL':''}/>{id==='typeless'&&<b>Typeless</b>}</span>}
function Heading({label,title,copy}){return <header className="section-heading" data-reveal><p className="eyebrow">{label}</p><h2>{title}</h2>{copy&&<p className="section-intro">{copy}</p>}</header>}

function MediaDialog({kind,locale,onClose}) {
 const dialog=useRef(null),video=useRef(null),timer=useRef(null);const [closing,setClosing]=useState(false);const zh=locale==='zh';
 useEffect(()=>{const opener=document.activeElement;const previous=document.body.style.overflow;document.body.style.overflow='hidden';if (dialog.current.showModal) dialog.current.showModal();
 else dialog.current.setAttribute('open', '');
 if(kind==='video')video.current?.play()?.catch(()=>{});return()=>{clearTimeout(timer.current);video.current?.pause();document.body.style.overflow=previous;opener?.focus({preventScroll:true});}},[kind]);
 function close(){if(closing)return;video.current?.pause();setClosing(true);if(!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches)onClose();else timer.current=setTimeout(onClose,160);}
 return <dialog ref={dialog} className={`media-dialog ${closing?'is-closing':''}`} aria-labelledby="media-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}><div className="media-surface"><header><h2 id="media-title">{kind==='video'?'Typeless × MrBeast':zh?'MrBeast 的公开推荐':'MrBeast’s public recommendation'}</h2><button autoFocus className="media-close icon-button" onClick={close} aria-label={zh?'关闭预览':'Close preview'}><Icon name="close"/></button></header>{kind==='video'?<video ref={video} controls playsInline preload="metadata" poster="/assets/mrbeast/poster.jpg" src="/assets/mrbeast/campaign.mp4" aria-label={zh?'合作视频':'Campaign video'}/>:<div className="evidence-viewport" tabIndex="0" role="region" aria-label={zh?'推荐截图，可左右滚动':'Recommendation screenshot, scroll horizontally'}><img src="/assets/mrbeast/post-evidence.png" width="1224" height="280" alt="MrBeast (@MrBeast): Typeless is a massive game changer, definitely give it a try! Mar 23, 2026. 154.1K Views."/></div>}<p>{kind==='video'?(zh?'合作视频 · 约 58 秒':'Campaign video · About 58 seconds'):(zh?'154.1K 为截图时该帖的浏览量。左右滑动或缩放查看细节。':'154.1K views at capture time. Scroll horizontally or zoom to inspect details.')}</p></div></dialog>;
}
function SectionNav({labels,ids,active,label}){
 const ref=useRef(null);const [line,setLine]=useState({opacity:0});
 useEffect(()=>{const nav=ref.current;function measure(){const link=nav.querySelector('[aria-current]');setLine(link?{width:link.offsetWidth,transform:`translateX(${link.offsetLeft}px)`,opacity:1}:{opacity:0});}measure();return observeSize(nav,measure);},[active,labels]);
 return <nav ref={ref} className="desktop-nav" aria-label={label}>{labels.map((text,i)=><a key={ids[i]} href={`#${ids[i]}`} aria-current={active===ids[i]?'location':undefined}>{text}</a>)}<span className="nav-indicator" style={line} aria-hidden="true"/></nav>;
}
function Campaign({locale,openCase}) {
 const zh=locale==='zh';const [media,setMedia]=useState(null);
 return <section className="campaign-section" id="mrbeast" aria-labelledby="campaign-title">
 <div className="campaign-heading"><p className="eyebrow">{zh?'代表合作 · 2026':'FEATURED CAMPAIGN · 2026'}</p><h2 id="campaign-title">Typeless × MrBeast</h2></div>
 <div className="campaign-layout"><div className="campaign-media"><button className="video-launch" onClick={()=>setMedia('video')} aria-label={zh?'播放合作视频，58 秒':'Play campaign video, 58 seconds'} aria-haspopup="dialog"><img src="/assets/mrbeast/poster.jpg" width="1920" height="1080" alt=""/><span className="video-play"><Play size={20} fill="currentColor" aria-hidden="true"/><span>{zh?'播放合作视频':'Play campaign video'}<small>00:58</small></span></span></button><p className="campaign-caption">{zh?'合作视频 · 00:58 · 点击播放':'Campaign video · 00:58 · Play on demand'}</p></div>
 <div className="campaign-role"><span className="eyebrow">{zh?'我负责的部分':'MY CONTRIBUTION'}</span><h3>{zh?'内容转化漏斗与增长策略':'Content conversion funnel & growth strategy'}</h3><p>{zh?'围绕“真实反应 + 极限评测”的内容方向，主导这次 Campaign 的内容转化漏斗与增长策略。':'Led the campaign’s content-conversion funnel and growth strategy around authentic reactions and stress-test storytelling.'}</p><a className="text-link" href="https://www.typeless.com/mrbeast" target="_blank" rel="noreferrer">{zh?'查看官方合作页面':'Official campaign page'}<Icon name="external"/></a><a className="text-link" href="#case-typeless" onClick={()=>openCase('typeless')}>{zh?'阅读我的 Typeless 工作案例':'Read my Typeless case study'}<Icon/></a></div></div>
 <details className="campaign-proof"><summary>{zh?'MrBeast 的公开推荐 · 查看截图':'MrBeast’s public recommendation · View screenshot'}</summary><figure><button className="evidence-launch" onClick={()=>setMedia('image')} aria-haspopup="dialog" aria-label={zh?'放大推荐截图':'Enlarge recommendation screenshot'}><img src="/assets/mrbeast/post-evidence.png" width="1224" height="280" loading="lazy" alt="MrBeast (@MrBeast): Typeless is a massive game changer, definitely give it a try! Mar 23, 2026. 154.1K Views."/></button><figcaption>{zh?'原帖日期：2026 年 3 月 23 日。154.1K 为截图时该帖的浏览量，不代表整体 Campaign 曝光。':'Post dated March 23, 2026. 154.1K reflects views of this post at capture time, not total campaign impressions.'}</figcaption></figure></details>
 {media&&<MediaDialog kind={media} locale={locale} onClose={()=>setMedia(null)}/>}</section>;
}

function Case({item,t,content,open,toggle,index}){
 return <article className={`case ${open?'is-open':''}`} id={`case-${item.id}`}><button className="case-trigger" aria-expanded={open} aria-controls={`details-${item.id}`} onClick={toggle}><span className="case-brand"><span className="case-number">0{index+1}</span><Logo id={item.id}/><span className="case-date">{item.timeline}</span></span><span className="case-summary"><strong>{t===captions.zh?({hemory:'用户研究与全球 GTM',typeless:'创作者合作与内容增长',jll:'企业 AI 产品增长'}[item.id]):({hemory:'User research & global GTM',typeless:'Creator partnerships & growth',jll:'Enterprise AI product growth'}[item.id])}</strong></span><span className="case-action"><span>{open?t.collapse:t.read}</span><Icon name="plus"/></span></button>
 <div className="case-expand" id={`details-${item.id}`} inert={!open} aria-hidden={!open}><div className="case-expand-inner"><div className="case-body">{item.id==='hemory'&&<ProductHuntAward locale={t===captions.zh?'zh':'en'}/>} <div className="case-quick-proof">{item.proofs.slice(0,3).map(p=><div key={p.label}><strong>{p.value}</strong><span>{p.label}</span></div>)}</div>
 {item.id==='typeless'&&<p className="ownership-note">{content.mediaContribution} · {t===captions.zh?'上述数据为团队及创作者合作成果。':'Figures reflect team and creator collaboration.'}</p>}
<div className="ownership"><span className="eyebrow">{content.ownershipLabel}</span><p>{item.ownership}</p><small>{item.role}</small></div><div className="case-flow">{item.flow.map((step,i)=><div key={step.label}><span>0{i+1}</span><strong>{step.label}</strong><p>{step.detail}</p></div>)}</div><div className="case-narrative">{item.sections.map(s=><section key={s.title}><h3>{s.title}</h3><p>{s.body}</p></section>)}</div>
 {item.reels&&<div className="public-proof"><h3>{t.evidence}</h3><div className="reel-list">{item.reels.map(r=><a href={r.url} target="_blank" rel="noreferrer" key={r.id}><img src={r.image} alt={r.title} width="361" height="640" loading="lazy"/><strong>{r.title}</strong><span>{r.views} {content.mediaViews}<Icon name="external"/></span></a>)}</div><small>{content.mediaDataNote}</small></div>}
 <blockquote>{item.takeaway}</blockquote><button className="text-link" onClick={toggle}>{t.collapse}<Icon name="plus" className="rotate"/></button></div></div></div></article>;
}
export default function App(){
 const [locale,setLocale]=useState(()=>{try{return localStorage.getItem('shawn-portfolio:locale:v1')==='en'?'en':'zh'}catch{return 'zh'}});
 const [menu,setMenu]=useState(false);const [active,setActive]=useState('');const [open,setOpen]=useState(null);const [copy,setCopy]=useState('idle');
 const header=useRef(null),menuButton=useRef(null),copyTimer=useRef(null);const content=siteContent[locale],t=captions[locale];
 const navIds=['work','projects','experience','about'];
 useEffect(()=>{document.documentElement.lang=locale==='zh'?'zh-CN':'en';document.title=content.meta.title;document.querySelector('meta[name="description"]')?.setAttribute('content',content.meta.description);try{localStorage.setItem('shawn-portfolio:locale:v1',locale)}catch{}},[locale,content]);
 useEffect(()=>{function hash(){const id=location.hash.replace('#case-','');if(ids.includes(id))setOpen(id)}hash();window.addEventListener('hashchange',hash);return()=>window.removeEventListener('hashchange',hash)},[]);
 useEffect(()=>{if(!menu)return;const outside=e=>{if(!header.current?.contains(e.target))setMenu(false)};const esc=e=>{if(e.key==='Escape'){setMenu(false);menuButton.current?.focus()}};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',esc);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',esc)}},[menu]);
 useEffect(()=>{
   if (!window.matchMedia) return;
   const media = window.matchMedia('(min-width: 900px)');
   const close = () => setMenu(false);
   if (media.addEventListener) {
     media.addEventListener('change', close);
     return () => media.removeEventListener('change', close);
   }
   // Older WebKit exposes only the original MediaQueryList listener API.
   if (media.addListener) {
     media.addListener(close);
     return () => media.removeListener(close);
   }
 },[]);
 useEffect(()=>{let frame;const sections=[...document.querySelectorAll('section[data-nav]')];function update(){frame=null;const marker=Math.max(110,innerHeight*.25);let next='';for(const section of sections){if(section.getBoundingClientRect().top<=marker)next=section.id;}if(document.querySelector('#contact').getBoundingClientRect().top<=marker)next='';setActive(next);}function queue(){if(!frame)frame=requestAnimationFrame(update);}update();window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);}},[]);
 useEffect(()=>{
   if (typeof IntersectionObserver !== 'function' || !window.matchMedia ||
       window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
   const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:0.05});document.querySelectorAll('[data-reveal]').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('will-reveal');observer.observe(el)}});return()=>observer.disconnect()},[]);
 useEffect(()=>()=>clearTimeout(copyTimer.current),[]);
 async function copyEmail(){clearTimeout(copyTimer.current);try{await navigator.clipboard.writeText('sheep1902@163.com');setCopy('success')}catch{setCopy('failed')}copyTimer.current=setTimeout(()=>setCopy('idle'),3000)}
 function toggleCase(id){if(open===id){document.querySelector(`#case-${id} .case-trigger`)?.focus({preventScroll:true});setOpen(null)}else setOpen(id)}
 return <><a className="skip-link" href="#main">{content.skip}</a><header className="site-header" ref={header}><div className="header-inner shell"><a className="brand" href="#" aria-label={content.homeLabel}><span>Shawn Xiao<span className="brand-cn"> / 肖扬</span></span></a><SectionNav labels={t.nav} ids={navIds} active={active} label={content.navLabel}/><div className="header-actions"><div className="language" role="group" aria-label={content.languageLabel}><button aria-pressed={locale==='zh'} onClick={()=>setLocale('zh')}>中</button><button aria-pressed={locale==='en'} onClick={()=>setLocale('en')}>EN</button></div><a className="button small header-contact" href="#contact">{locale==='zh'?'联系我':'Get in touch'}<Icon name="external"/></a><button className="menu-button icon-button" ref={menuButton} aria-label={menu?t.closeMenu:t.menu} aria-expanded={menu} aria-controls="mobile-nav" onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'menu'}/></button></div></div><div className={`mobile-nav ${menu?'visible':''}`} id="mobile-nav" inert={!menu}>{t.nav.map((label,i)=><a href={`#${navIds[i]}`} key={label} onClick={()=>setMenu(false)}>{label}<Icon/></a>)}<a href={links.resume} target="_blank" rel="noreferrer" onClick={()=>setMenu(false)}>{t.secondary}<Icon name="external"/></a><a href="#contact" onClick={()=>setMenu(false)}>{locale==='zh'?'联系我':'Contact'}<Icon name="mail"/></a></div></header>
 <main id="main" tabIndex="-1"><section className="hero"><div className="shell hero-copy hero-with-portrait"><div className="hero-text"><a className="availability" href="#contact"><span className="status-dot"/>{t.available}<Icon/></a><h1>{t.headline}</h1><p className="hero-intro">{t.intro}</p><div className="hero-actions"><a className="button" href="#work">{t.primary}<Icon/></a><a className="button secondary" href={links.resume} target="_blank" rel="noreferrer">{t.secondary}</a></div><ProductHuntAward locale={locale} compact onOpen={()=>setOpen('hemory')}/></div><div className="hero-portrait"><img src="/assets/shawn-avatar-cartoon-v5-transparent.png" alt={content.hero.portraitAlt} width="1166" height="1349" fetchPriority="high"/></div></div></section>
 <section className="section shell work-section" id="work" data-nav><Campaign locale={locale} openCase={setOpen}/><Heading label={t.selected} title={t.caseTitle}/><div className="case-list" data-reveal>{ids.map((id,i)=><Case key={id} item={content.work.cases.find(c=>c.id===id)} t={t} content={content.work} index={i} open={open===id} toggle={()=>toggleCase(id)}/>)}</div></section>
 <section className="project-section" id="projects" data-nav><div className="shell section"><Heading label={t.projects} title={t.projectTitle}/><ProductShowcase products={content.lab.products} locale={locale}/></div></section>
 <section className="section shell experience-section" id="experience" data-nav><Heading label={t.journey} title={t.journeyTitle}/><ol className="timeline" data-reveal>{content.journey.entries.slice(0,5).reverse().map((e,i)=><li key={e.company}><span className="timeline-year">{e.year}</span><span className="timeline-dot"/><div className="timeline-company"><h3>{e.company}</h3><span>{e.city}</span></div><div className="timeline-role"><strong>{e.role}</strong><p>{e.proof}</p></div>{i<2||i===3?<a href={`#case-${i===0?'hemory':i===1?'typeless':'jll'}`} aria-label={`${t.read} ${e.company}`} onClick={()=>setOpen(i===0?'hemory':i===1?'typeless':'jll')}><Icon/></a>:<span/>}</li>)}</ol></section>
 <section className="about-section" id="about" data-nav><div className="section shell"><div className="about-grid"><div className="about-copy" data-reveal><p className="eyebrow">{t.about}</p><h2>{t.aboutTitle}</h2><p>{content.about.body}</p><a className="text-link" href={links.resume} target="_blank" rel="noreferrer">{t.secondary}<Icon name="external"/></a></div></div><div className="education-heading"><h3>{t.education}</h3><span>2021 — 2027</span></div><div className="education-grid" data-reveal>{content.education.schools.slice().reverse().map(s=><article key={s.school}><div className={`school-logo ${s.logoTone}`}>{s.logoTone==='lingnan'?<svg className="lingnan-crest" viewBox="220 245 410 410" role="img" aria-label={locale==='zh'?'岭南大学校徽':'Lingnan University crest'}><image href={s.logo} width="3110" height="963"/></svg>:<img src={s.logoTone==='hku'?'/assets/education/hku-crest-full.png':s.logo} alt={s.logoAlt} width={s.logoWidth} height={s.logoHeight} loading="lazy"/>}</div><div><span>{s.years}</span><h3>{s.school}</h3><p>{s.degree}</p></div></article>)}</div></div></section>
 <section className="contact-section" id="contact"><div className="shell contact-inner" data-reveal><p className="eyebrow">{t.contact}</p><h2>{t.contactTitle}</h2><p>{t.contactCopy}</p><div className="contact-email-row"><a href={links.email}>sheep1902@163.com</a><button className="icon-button" aria-label={copy==='success'?t.copied:t.copy} onClick={copyEmail}><Icon name={copy==='success'?'check':'copy'}/></button></div><span className="copy-status" role="status">{copy==='success'?t.copied:copy==='failed'?t.failed:''}</span><div className="contact-links"><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn<Icon name="external"/></a><a href={links.x} target="_blank" rel="noreferrer">X<Icon name="external"/></a><a href={links.resume} target="_blank" rel="noreferrer">{t.secondary}<Icon name="external"/></a></div><p className="contact-availability"><span className="status-dot"/>{t.available}</p></div><footer className="shell"><a className="brand" href="#">Shawn Xiao</a><span>© 2026 Shawn Xiao</span><span>{t.footer}</span></footer></section></main></>;
}
