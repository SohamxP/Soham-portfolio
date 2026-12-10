import { useState } from 'react';
import { personal, publishedArticles as articles, caseDetails, screenshots, slug, projectPath, articlePath } from './personalContent';

const nav = [['Home','/'],['Work','/work'],...(articles.length ? [['Writing','/writing']] : []),['Now','/now'],['About','/about']];
function Out({href, children}) { return <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>; }
export function SiteNavigation({path}) {
  return <nav className="personal-nav" aria-label="Main navigation">{nav.map(([name,href]) => {
    const active = path === href || (href !== '/' && path.startsWith(href+'/'));
    return <a key={href} href={href} aria-current={active?'page':undefined}>{name}</a>;
  })}</nav>;
}
export function PageHeading({title, description, children}) {
  return <header className="personal-heading"><h1>{title}</h1><p>{description}</p>{children}</header>;
}
export function FeaturedWork({projects}) {
  return <div className="personal-list">{projects.slice(0,2).map(p => <article className="personal-list-item" key={p.name}><h3><a href={projectPath(p)}>{p.name} <span aria-hidden="true">↗</span></a></h3><p>{p.description}</p><p className="personal-meta">{p.tags.slice(0,3).join(' · ')}</p></article>)}</div>;
}
export function WritingList({limit}) {
  const [category,setCategory]=useState('All');
  const categories=['All',...new Set(articles.map(a=>a.category))];
  const visible=articles.filter(a=>category==='All'||a.category===category).slice(0,limit);
  return <>{!limit && <div className="personal-filters" aria-label="Filter articles">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>}<div className="personal-list">{visible.map(a=><article className="personal-list-item" key={a.slug}><p className="personal-meta">{a.category}{a.draft?' · Preview draft':''}</p><h3><a href={articlePath(a)}>{a.title} <span aria-hidden="true">↗</span></a></h3><p>{a.summary}</p></article>)}</div></>;
}
export function ProjectMedia({project, compact=false}) {
  const images=screenshots[slug(project.name)]||[];
  if (!images.length) return null;
  return <div className={'personal-gallery'+(compact?' compact':'')}>{(compact?images.slice(0,1):images).map(img=><figure key={img.src}><a href={img.src} target="_blank" rel="noopener noreferrer"><img src={img.src} alt={img.alt} loading="lazy" decoding="async"/></a><figcaption>{img.alt}</figcaption></figure>)}</div>;
}
export function ProjectCaseStudy({project}) {
  const detail=caseDetails[slug(project.name)];
  const related=articles.filter(a=>a.project===slug(project.name));
  return <article className="personal-article"><a className="personal-back" href="/work">← All work</a><PageHeading title={project.name} description={project.subtitle}/><p className="personal-meta">{project.period}</p><p>{project.description}</p><div className="project-links">{project.github&&<Out href={project.github}>Source code</Out>}{project.demo&&<Out href={project.demo}>Live demo</Out>}{project.walkthrough&&<Out href={project.walkthrough.url}>{project.walkthrough.label}</Out>}</div><ProjectMedia project={project}/><h2>How it works</h2><p>{detail?.architecture}</p><h2>Engineering decisions</h2><ul className="detail-list">{project.points.map(p=><li key={p}>{p}</li>)}</ul><h2>Results and evidence</h2><dl className="project-highlights">{project.highlights.map(h=><div className="project-highlight" key={h.value}><dt>{h.value}</dt><dd>{h.label}</dd></div>)}</dl><div className="project-links">{project.technicalLinks.map(l=><Out key={l.url} href={l.url}>{l.label}</Out>)}</div><h2>Limitations</h2><p>{detail?.limitation}</p><h2>Technology</h2><div className="tags">{project.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div>{related.length>0&&<><h2>Related writing</h2><div className="personal-list">{related.map(a=><div className="personal-list-item" key={a.slug}><a href={articlePath(a)}>{a.title} ↗</a></div>)}</div></>}</article>;
}
export function ArticlePage({article}) {
  return <article className="personal-article"><a className="personal-back" href="/writing">← All writing</a><PageHeading title={article.title} description={article.summary}/><p className="personal-meta">{article.category}{article.draft?' · Preview draft — review before publishing':''}</p>{article.sections.map(s=><section key={s.title}><h2>{s.title}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}{s.code&&<pre><code>{s.code}</code></pre>}</section>)}{article.project && <><h2>Related project</h2><a className="personal-more" href={'/work/'+article.project}>Read the case study ↗</a></>}</article>;
}
function Music({compact=false}) {
  const tracks=compact?personal.music.tracks.slice(0,1):personal.music.tracks;
  return <div className="personal-hobby"><div className="personal-hobby-heading"><span className="personal-hobby-symbol" aria-hidden="true">♫</span><div><h3>On repeat</h3><p className="personal-meta">Music · YouTube</p></div></div>{tracks.length ? <div className="personal-list">{tracks.map(t=><div className="personal-list-item" key={t.url}><h3><Out href={t.url}>{t.title}</Out></h3><p>{t.artist}</p></div>)}</div> : <p>Switching to YouTube for music. My on-repeat picks will live here.</p>}{!compact&&personal.music.playlist&&<Out href={personal.music.playlist}>My playlist</Out>}{!compact && personal.music.favorites.length > 0 && <><h3 className="personal-favorites-heading">All-time favorites</h3><div className="personal-list">{personal.music.favorites.map((t,i)=><div className="personal-list-item" key={t.url || i}><h3>{t.url ? <Out href={t.url}>{t.title}</Out> : t.title}</h3><p>{t.artist}</p></div>)}</div></>}</div>;
}
function Chess({compact=false}) {
  const chess=personal.chess;
  return <div className="personal-hobby">
    <div className="personal-hobby-heading">
      <span className="personal-hobby-symbol chess-symbol" aria-hidden="true">♞</span>
      <div><h3>Chess corner</h3><p className="personal-meta">Chess.com</p></div>
    </div>
    {chess.username && <p className="chess-profile-link"><Out href={'https://www.chess.com/member/'+encodeURIComponent(chess.username)}>{chess.username}</Out></p>}
    {!compact && chess.milestone && <p className="personal-meta">{chess.milestone.days}-day streak reached on {chess.milestone.asOf}</p>}
  </div>;
}
function Interests({compact=false}) {
  if (!personal.interests.length) return null;
  return <div className={'personal-interests'+(compact?' personal-interests-compact':'')}>
    <h3>Currently hooked on</h3>
    {personal.interests.map(i => <div className="personal-interest" key={i.title}>
      <p className="personal-meta">{i.category}</p>
      <p><strong>{i.url ? <Out href={i.url}>{i.title}</Out> : i.title}</strong></p>
      {i.detail && <p>{i.detail}</p>}
    </div>)}
  </div>;
}
export function NowPreview() {
  return <><div className="personal-hobbies"><Music compact/><Chess compact/></div><Interests compact/></>;
}
export function NowPage() {
  return <div className="personal-now">
    <section className="section"><h2 className="section-title">Building</h2><p>Reworking this website into a more personal space for projects, writing and interests.</p></section>
    <section className="section"><Interests/></section>
    <section className="section"><h2 className="section-title">Outside of code</h2><div className="personal-hobbies"><Music/><Chess/></div></section>
  </div>;
}
