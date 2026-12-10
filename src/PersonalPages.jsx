import { useState } from 'react';
import { personal, publishedArticles as articles, caseDetails, screenshots, slug, projectPath, articlePath } from './personalContent';

const nav = [['Home','/'],['Work','/work'],...(articles.length ? [['Writing','/writing']] : []),['Lately','/lately'],['About','/about']];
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
// A video thumbnail uses the publisher's original artwork, not a generated cover.
function youtubeThumbnail(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    const parts = parsed.pathname.split('/').filter(Boolean);
    const id = host === 'youtu.be' ? parts[0] :
      ['www.youtube.com','youtube.com','m.youtube.com','music.youtube.com'].includes(host)
        ? parsed.searchParams.get('v') || (['shorts','live','embed'].includes(parts[0]) ? parts[1] : '') : '';
    return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? 'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg' : '';
  } catch { return ''; }
}
function Poster({src,alt,href,className=''}) {
  const [failed,setFailed]=useState(false);
  if (!src || failed) return null;
  const image=<img className={'personal-poster '+className} src={src} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>;
  return href ? <a className="poster-link" href={href} target="_blank" rel="noopener noreferrer">{image}</a> : image;
}
function SongRow({track}) {
  const image=track.image || youtubeThumbnail(track.url);
  return <div className="personal-list-item personal-song">
    <Poster key={image} src={image} alt={track.title+' — '+track.artist+' video artwork'} href={track.url}/>
    <div className="personal-song-copy"><h3>{track.url ? <Out href={track.url}>{track.title}</Out> : track.title}</h3><p>{track.artist}</p></div>
  </div>;
}
function Music({compact=false}) {
  const tracks=compact?personal.music.tracks.slice(0,1):personal.music.tracks;
  return <div className={'personal-hobby'+(compact?' personal-music-compact':' personal-music-full')}>
    <div className="personal-hobby-heading"><span className="personal-hobby-symbol" aria-hidden="true">♫</span><div><h3>{compact?'On repeat':'Music'}</h3><p className="personal-meta">{compact?'Music · YouTube':'Listening on YouTube'}</p></div></div>
    <div className="personal-music-groups">
      <div className="personal-music-group">
        {!compact && <h4>On repeat</h4>}
        {tracks.length ? <div className="personal-list personal-song-list">{tracks.map(t=><SongRow track={t} key={t.url || t.title}/>)}</div> : <p>My on-repeat picks will live here.</p>}
      </div>
      {!compact && personal.music.favorites.length > 0 && <div className="personal-music-group"><h4>All-time favorites</h4><div className="personal-list personal-song-list">{personal.music.favorites.map(t=><SongRow track={t} key={t.url || t.title}/>)}</div></div>}
    </div>
    {!compact && personal.music.playlist && <p><Out href={personal.music.playlist}>My playlist</Out></p>}
  </div>;
}
function Chess() {
  const chess=personal.chess;
  return <div className="personal-hobby">
    <div className="personal-hobby-heading">
      <span className="personal-hobby-symbol chess-symbol" aria-hidden="true">♞</span>
      <div><h3>Chess corner</h3><p className="personal-meta">Chess.com</p></div>
    </div>
    {chess.username && <p className="chess-profile-link"><Out href={'https://www.chess.com/member/'+encodeURIComponent(chess.username)}>{chess.username}</Out></p>}
    {chess.milestone && <div className="personal-streak"><strong>{chess.milestone.days}-day streak</strong><p className="personal-meta">As of {chess.milestone.asOf}</p></div>}
  </div>;
}
function noteExcerpt(text, limit=150) {
  const clean=text.trim().replace(/\s+/g,' ');
  if(clean.length<=limit) return clean;
  const cut=clean.slice(0,limit+1);
  const space=cut.lastIndexOf(' ');
  return (space>0?cut.slice(0,space):cut.slice(0,limit)).trimEnd()+'…';
}
function noteDate(date) {
  const parsed=new Date(date+'T00:00:00Z');
  return Number.isNaN(parsed.getTime()) ? date : new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(parsed);
}
function InterestNotes({interest,compact}) {
  const notes=(interest.updates || []).filter(n=>n.date && typeof n.text==='string' && n.text.trim()).slice().sort((a,b)=>b.date.localeCompare(a.date));
  if (!notes.length) return null;
  return <div className="personal-interest-notes">
    <h4>{compact?'Latest thought':'My thoughts'}</h4>
    {(compact?notes.slice(0,1):notes).map((n,index)=><article className="personal-note" key={n.date+'-'+index}>
      <time className="personal-meta" dateTime={n.date}>{noteDate(n.date)}</time>
      {n.title && <h5>{n.title}</h5>}
      {compact ? <p>{noteExcerpt(n.summary?.trim() || n.text)}</p> : n.text.split(/\n\s*\n/).map((paragraph,i)=><p key={i}>{paragraph}</p>)}
    </article>)}
    {compact && <a className="personal-more" href="/lately#interests">Read my thoughts →</a>}
  </div>;
}
function Interests({compact=false}) {
  if (!personal.interests.length) return null;
  return <section id="interests" className={'personal-interests'+(compact?' personal-interests-compact':'')}>
    <h3>Currently hooked on</h3>
    {personal.interests.map(i => <div className="personal-interest" key={i.title}>
      <div className="personal-interest-overview">
        <Poster key={i.image} src={i.image} alt={i.imageAlt || i.title} href={i.imageSource || i.url} className="interest-poster"/>
        <div className="personal-interest-copy">
          <p className="personal-meta">{i.category}</p>
          <p><strong>{i.url ? <Out href={i.url}>{i.title}</Out> : i.title}</strong></p>
          {i.detail && <p>{i.detail}</p>}
          {i.imageCredit && <p className="personal-meta">{i.imageCredit}</p>}
        </div>
      </div>
      <InterestNotes interest={i} compact={compact}/>
    </div>)}
  </section>;
}
export function NowPreview() {
  return <><div className="personal-hobbies personal-home-hobbies"><Music compact/><Chess/></div><Interests compact/></>;
}
export function NowPage() {
  return <div className="personal-now">
    <section className="section"><h2 className="section-title">Building</h2><p>Reworking this website into a more personal space for projects, writing and interests.</p></section>
    <section className="section"><h2 className="section-title">Outside of code</h2>
      <div className="personal-outside">
        <Interests/>
        <Chess/>
        <Music/>
      </div>
    </section>
  </div>;
}
