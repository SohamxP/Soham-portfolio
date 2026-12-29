import { useEffect, useRef, useState } from 'react';
import { fallbackRatings, isSnapshot } from './chessRatings';
import { InferenceFlow, InferenceResults } from './InferenceStudy';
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
export function ProjectList({ projects, featured = false }) {
  const visible = featured ? projects.filter(p => p.featured).sort((a,b) => a.featured - b.featured) : projects;
  return <div className={featured ? 'project-list featured-work' : 'project-list'}>
    {visible.map(project => {
      const id = slug(project.name);
      const image = screenshots[id]?.[0];
      return <article key={id} id={id} className="project-entry">
        <div className="project-row">
          {image && <img src={image.thumbnail || image.src} alt="" width="168" height="114" loading="lazy"/>}
          <div>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <p className="result">{project.result}</p>
            <div className="tags">{project.tags.slice(0,id === 'llm-inference-engine' ? 4 : 3).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
          </div>
        </div>
        <div className="project-links">
          <a className="case-link" href={projectPath(project)} aria-label={project.name + " case study"}>Case study →</a>
          {project.demo && <Out href={project.demo}>Live demo</Out>}
          {project.github && <Out href={project.github}>GitHub</Out>}
          {project.walkthrough && <Out href={project.walkthrough.url}>{project.walkthrough.label}</Out>}
        </div>
      </article>;
    })}
  </div>;
}
function readingMinutes(article) {
  const words=article.sections.flatMap(s=>s.paragraphs).join(' ').replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g,'$1').trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words/220));
}
function ArticleMeta({article}) {
  return <p className="personal-meta article-meta">{article.category}{article.date && <> · <time dateTime={article.date}>{noteDate(article.date)}</time></>} · {readingMinutes(article)} min read{article.draft && ' · Local draft'}</p>;
}
export function WritingList({limit}) {
  const Heading = limit ? 'h3' : 'h2';
  const [category,setCategory]=useState('All');
  const categories=['All',...new Set(articles.map(a=>a.category))];
  const visible=articles.filter(a=>category==='All'||a.category===category).slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,limit);
  return <>{!limit && categories.length>2 && <div className="personal-filters" aria-label="Filter articles">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>}<div className="personal-list">{visible.map(a=><article className="personal-list-item writing-list-item" key={a.slug}><ArticleMeta article={a}/><Heading><a href={articlePath(a)}>{a.title} <span aria-hidden="true">↗</span></a></Heading><p>{a.summary}</p></article>)}</div></>;
}
function ProjectMedia({project}) {
  const images = screenshots[slug(project.name)];
  if (!images?.length) return null;
  const widest = Math.max(...images.map(img => img.width / img.height));
  return <div className="personal-gallery" style={{ '--widest': widest }}>
    {images.map(({src, width, height, alt}) => (
      <figure key={src} style={{ '--ratio': width / height }}>
        <a href={src} target="_blank" rel="noopener noreferrer">
          <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async"/>
        </a>
        <figcaption>{alt}</figcaption>
      </figure>
    ))}
  </div>;
}
function BenchmarkFigure({comparison}) {
  const { title, labels, values, maximum = Math.max(...values), digits = 3, unit, note, url, source } = comparison;
  return <figure className="comparison">
    <figcaption><strong>{title}</strong></figcaption>
    {labels.map((label, i) => <div className="bar-row" key={label}>
      <span>{label}</span>
      <span aria-hidden="true"><i style={{ width: (100 * values[i] / maximum) + '%' }}/></span>
      <span>{values[i].toFixed(digits)} {unit}</span>
    </div>)}
    <p>{note} <Out href={url}>{source}</Out></p>
  </figure>;
}

function Highlights({project}) {
  return <dl className="project-highlights">{project.highlights.map(h =>
    <div className="project-highlight" key={h.value}><dt>{h.value}</dt><dd>{h.label}</dd></div>
  )}</dl>;
}

export function ProjectCaseStudy({project}) {
  const id = slug(project.name);
  const detail = caseDetails[id];
  const related = articles.filter(a => a.project === id);
  const inference = id === 'llm-inference-engine';
  return <article className="personal-article">
    <a className="personal-back" href="/work">← All work</a>
    <PageHeading title={project.name} description={project.subtitle}/>
    <p className="personal-meta">{project.period}</p>
    <p>{project.description}</p>
    {inference && <>
      <p>{detail.architecture}</p>
      <h2>Local results · Apple M4</h2>
      <Highlights project={project}/>
      <h2>Inference Lab</h2>
      <p>Stream a live completion and inspect its client timings in the Vue and Frappe UI playground. Performance Lab displays recorded trials. The scheduler view replays recorded admissions and simulates replica routing.</p>
    </>}
    <div className="project-links">
      {project.github && <Out href={project.github}>GitHub</Out>}
      {project.demo && <Out href={project.demo}>Live demo</Out>}
      {project.walkthrough && <Out href={project.walkthrough.url}>{project.walkthrough.label}</Out>}
    </div>
    <ProjectMedia project={project}/>
    <h2>How it works</h2>
    {inference ? <InferenceFlow/> : <p>{detail.architecture}</p>}
    {detail.reasoning && <p>{detail.reasoning}</p>}
    <h2>Engineering decisions</h2>
    <ul className="detail-list">{project.points.map(p => <li key={p}>{p}</li>)}</ul>
    {inference ? <InferenceResults detail={detail}/> : <><h2>Results and evidence</h2>{detail.comparisons?.map(c => <BenchmarkFigure key={c.title} comparison={c}/>)}<Highlights project={project}/></>}
    {detail.load && <><h2>What happened under load</h2><p>{detail.load}</p></>}
    <div className="project-links">{project.technicalLinks.map(l => <Out key={l.url} href={l.url}>{l.label}</Out>)}</div>
    <h2>Limitations</h2><p>{detail.limitation}</p>
    <h2>Next step</h2><p>{detail.next}</p>
    <h2>Technology</h2>
    <div className="tags">{project.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
    {related.length > 0 && <><h2>Related writing</h2><div className="personal-list">{related.map(a =>
      <div className="personal-list-item" key={a.slug}><a href={articlePath(a)}>{a.title} →</a></div>
    )}</div></>}
  </article>;
}
// Limited inline formatting for authored text; no raw HTML injection.
function ArticleText({value}) {
  const parts=value.split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*[^*]+\*)/g);
  return parts.map((part,index)=>{
    const link=part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if(link) return <a key={index} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>;
    if(part.startsWith('*')&&part.endsWith('*')&&part.length>2) return <em key={index}>{part.slice(1,-1)}</em>;
    return part;
  });
}
function ArticleFigure({media}) {
  const [failed,setFailed]=useState(false);
  const [playing,setPlaying]=useState(false);
  if(!media) return null;
  return <figure className="article-figure">
    {media.video ? <div className="article-video">{playing ?
      <iframe title={media.caption} src={'https://www.youtube-nocookie.com/embed/'+media.video+'?autoplay=1'} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/> :
      <button className="article-video-play" type="button" aria-label={'Play video '+media.caption} onClick={()=>setPlaying(true)}>{!failed && <img src={'https://i.ytimg.com/vi/'+media.video+'/hqdefault.jpg'} alt="" loading="lazy" onError={()=>setFailed(true)}/>}<span className="article-play-label"><span aria-hidden="true">▶</span> Play video</span></button>}
    </div> : !failed && <a href={media.source} target="_blank" rel="noopener noreferrer"><img className="article-photo" src={media.src} alt={media.alt} loading="lazy" decoding="async" onError={()=>setFailed(true)}/></a>}
    <figcaption>{media.caption} <span><a href={media.source} target="_blank" rel="noopener noreferrer">{media.credit}</a>{media.licenseUrl && <> · <a href={media.licenseUrl} target="_blank" rel="noopener noreferrer">{media.license}</a></>}</span></figcaption>
  </figure>;
}
export function ArticlePage({article}) {
  return <article className="personal-article writing-article">
    <a className="personal-back" href="/writing">← All writing</a>
    <header className="writing-header"><ArticleMeta article={article}/><h1>{article.title}</h1>{article.updatedAt && <p className="personal-meta">Updated <time dateTime={article.updatedAt}>{noteDate(article.updatedAt)}</time></p>}<p className="writing-subtitle">{article.summary}</p></header>
    {article.cover && <ArticleFigure media={article.cover}/>}
    {article.sections.map((s,index)=><section className="writing-section" key={s.title||index}>{s.title && <h2>{s.title}</h2>}{s.paragraphs.map((paragraph,i)=><p key={i}><ArticleText value={paragraph}/></p>)}{s.media && <ArticleFigure media={s.media}/>}{s.code&&<pre><code>{s.code}</code></pre>}</section>)}
    {article.project && <><h2>Related project</h2><a className="personal-more" href={'/work/'+article.project}>Read the case study ↗</a></>}
    <footer className="writing-end"><a className="personal-back" href="/writing">← All writing</a></footer>
  </article>;
}
// A video thumbnail uses the publisher's original artwork, not a generated cover.
function youtubeId(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    const parts = parsed.pathname.split('/').filter(Boolean);
    const id = host === 'youtu.be' ? parts[0] :
      ['www.youtube.com','youtube.com','m.youtube.com','music.youtube.com'].includes(host)
        ? parsed.searchParams.get('v') || (['shorts','live','embed'].includes(parts[0]) ? parts[1] : '') : '';
    return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? id : '';
  } catch { return ''; }
}
function Poster({src,alt,href,className=''}) {
  const [failed,setFailed]=useState(false);
  if (!src || failed) return null;
  const image=<img className={'personal-poster '+className} src={src} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>;
  return href ? <a className="poster-link" href={href} target="_blank" rel="noopener noreferrer">{image}</a> : image;
}
function RecordTile({track}) {
  const dialog = useRef(null);
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(track.url);
  const image = track.image || (id && 'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg');
  const title = track.title + ' — ' + track.artist;
  return <article className="personal-record">
    <div className="personal-record-art">
      <span aria-hidden="true" className="personal-record-fallback">♫</span>
      <Poster src={image} alt=""/>
      {id && <button type="button" className="play-track" aria-label={'Play '+title}
        onClick={() => { dialog.current.showModal(); setPlaying(true); }}><span aria-hidden="true">▶</span></button>}
    </div>
    <div className="personal-record-copy"><h4><Out href={track.url}>{track.title}</Out></h4><p>{track.artist}</p></div>
    {id && <dialog ref={dialog} className="music-dialog" aria-label={title} onClose={() => setPlaying(false)}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div className="section-bar">
        <Out href={track.url}>Watch on YouTube</Out>
        <button type="button" aria-label="Close video" onClick={() => dialog.current.close()}>×</button>
      </div>
      {playing && <iframe src={'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1'} title={title}
        allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>}
    </dialog>}
  </article>;
}
function Music({compact=false}) {
  const tracks=personal.music.tracks.filter(t=>!t.archivedAt);
  return <div className={'personal-hobby'+(compact?' personal-music-compact':' personal-music-full')}>
    <div className="personal-hobby-heading"><span className="personal-hobby-symbol" aria-hidden="true">♫</span><div><h3>{compact?'On repeat':'Music'}</h3><p className="personal-meta">{compact?'Music · YouTube':'Listening on YouTube'}</p></div></div>
    {compact ? <div className="personal-record-grid">{tracks.map(t => <RecordTile track={t} key={t.url}/>)}</div> : <>
      {tracks.length > 0 && <section className="personal-record-group"><h4>On repeat</h4><div className="personal-record-grid">{tracks.map(t=><RecordTile track={t} key={t.url || t.title}/>)}</div></section>}
      {personal.music.favorites.length > 0 && <section className="personal-record-group"><h4>All-time favorites</h4><div className="personal-record-grid">{personal.music.favorites.map(t=><RecordTile track={t} key={t.url || t.title}/>)}</div></section>}
      {personal.music.playlist && <p><Out href={personal.music.playlist}>My playlist</Out></p>}
    </>}
  </div>;
}
function Chess() {
  const chess = personal.chess;
  const [snapshot, setSnapshot] = useState(fallbackRatings);
  useEffect(() => {
    if (import.meta.env.DEV) return;
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch('/.netlify/functions/chess-ratings', { signal: controller.signal });
        if (!response.ok) return;
        const latest = await response.json();
        if (isSnapshot(latest)) setSnapshot(current => latest.asOf >= current.asOf ? latest : current);
      } catch {
        // Keep the last displayed ratings and their actual date.
      }
    }
    load();
    const timer = setInterval(load, 60 * 60 * 1000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);
  return <div className="personal-hobby personal-chess">
    <div className="personal-hobby-heading">
      <span className="personal-chess-avatar" aria-hidden="true">♞</span>
      <div><h3>On the Board</h3><p className="personal-meta">Chess.com</p></div>
    </div>
    {chess.username && <p className="chess-profile-link"><Out href={'https://www.chess.com/member/'+encodeURIComponent(chess.username)}>{chess.username}</Out></p>}
    <dl className="personal-chess-ratings">
      {Object.keys(fallbackRatings.ratings).map(label =>
        <div key={label}><dt>{label}</dt><dd>{snapshot.ratings[label]}</dd></div>
      )}
    </dl>
    <p className="personal-meta">Ratings as of <time dateTime={snapshot.asOf}>{noteDate(snapshot.asOf)}</time></p>
    {chess.milestone && <div className="personal-streak"><span className="personal-streak-mark" aria-hidden="true">✦</span><div><strong>{chess.milestone.days}-day streak</strong><p className="personal-meta">As of {chess.milestone.asOf}</p></div></div>}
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
function InterestEntry({interest:i,compact=false,archived=false}) {
  return <div className="personal-interest">
    <div className="personal-interest-overview">
      <Poster key={i.image} src={i.image} alt={i.imageAlt || i.title} href={i.imageSource || i.url} className="interest-poster"/>
      <div className="personal-interest-copy">
        <p className="personal-meta">{archived ? 'Archived '+noteDate(i.archivedAt) : i.category}</p>
        <p><strong>{i.url ? <Out href={i.url}>{i.title}</Out> : i.title}</strong></p>
        {i.detail && <p>{i.detail}</p>}
        {i.imageCredit && <p className="personal-meta">{i.imageCredit}</p>}
      </div>
    </div>
    <InterestNotes interest={i} compact={compact}/>
  </div>;
}
function Interests({compact=false}) {
  const active=personal.interests.filter(i=>!i.archivedAt);
  if (!active.length) return null;
  return <section id="interests" className={'personal-interests'+(compact?' personal-interests-compact':'')}>
    <h3>Currently hooked on</h3>
    {active.map(i=><InterestEntry key={i.title} interest={i} compact={compact}/>)}
  </section>;
}
function WorthALook() {
  const finds=personal.finds.filter(f=>f.title && f.url).slice().sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  if(!finds.length) return null;
  return <section className="section" id="worth-a-look"><h2 className="section-title">Worth a Look</h2>
    <p className="personal-collection-intro">Things I've come across and wanted to share.</p>
    <div className="personal-list">{finds.map(f=><article className="personal-list-item" key={f.url}>
      <p className="personal-meta">{[f.category,f.date && noteDate(f.date)].filter(Boolean).join(' · ')}</p>
      <h3><Out href={f.url}>{f.title}</Out></h3>{f.note && <p>{f.note}</p>}
    </article>)}</div>
  </section>;
}
function PersonalArchive() {
  const interests=personal.interests.filter(i=>i.archivedAt).slice().sort((a,b)=>b.archivedAt.localeCompare(a.archivedAt));
  const tracks=personal.music.tracks.filter(t=>t.archivedAt).slice().sort((a,b)=>b.archivedAt.localeCompare(a.archivedAt));
  if (!interests.length && !tracks.length) return null;
  return <section className="section" id="archive"><h2 className="section-title">From the archive</h2>
    <p className="personal-collection-intro">Things I used to be hooked on, and music that was once on repeat.</p>
    {interests.length>0 && <div className="personal-interests personal-archive-group"><h3>Previously hooked on</h3>{interests.map(i=><details className="personal-archive-interest" key={i.title+'-'+i.archivedAt}><summary>{i.title}<span className="personal-meta"> · {noteDate(i.archivedAt)}</span></summary><InterestEntry interest={i} archived/></details>)}</div>}
    {tracks.length>0 && <div className="personal-hobby personal-archive-group"><h3>Previously on repeat</h3><div className="personal-record-grid">{tracks.map((t,index)=><div className="personal-archive-track" key={(t.url||t.title)+'-'+t.archivedAt+'-'+index}><RecordTile track={t}/><p className="personal-meta">Archived {noteDate(t.archivedAt)}</p></div>)}</div></div>}
  </section>;
}
export function NowPreview() {
  return <><div className="personal-hobbies personal-home-hobbies"><Music compact/><Chess/></div><Interests compact/></>;
}
export function NowPage() {
  return <div className="personal-now">
    {personal.building && <section className="section">
      <h2 className="section-title">Building</h2>
      <p>{personal.building.note} <a className="building-link" href={personal.building.url}>{personal.building.label} →</a></p>
    </section>}
    <section className="section"><h2 className="section-title">Outside of code</h2>
      <div className="personal-outside">
        <Interests/>
        <Chess/>
        <Music/>
      </div>
    </section>
    <WorthALook/>
    <PersonalArchive/>
  </div>;
}
