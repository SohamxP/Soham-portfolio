import { renderToString } from 'react-dom/server';
import App from './App';
import { profile, projects } from './data';
import { screenshots, publishedArticles, projectPath, articlePath } from './personalContent';

const origin = 'https://sohampanchal.dev';
const routes = [
  ['/', 'Soham Panchal', 'Computer Science at UT Arlington. I build backend systems, search tools and AI infrastructure in Java and Python.'],
  ['/work', 'Work', 'Engineering projects, benchmarks and my backend and platform internship at E-Sutra Technologies.'],
  ['/writing', 'Writing', 'Essays and notes on chess, engineering and other interests.'],
  ['/lately', 'Lately', 'Working on PlySense, playing chess, music and what I’ve been following lately.'],
  ['/about', 'About', 'Computer science, mathematics and tutoring at UT Arlington, plus my interest in ML infrastructure and backend reliability.'],
  ...projects.map(p => [projectPath(p), p.name, p.description]),
  ...publishedArticles.map(a => [articlePath(a), a.title, a.summary, a]),
  ['/404', 'Page not found', 'This page does not exist.'],
];

export function pages() {
  return routes.map(([path, name, description, article]) => {
    const url = origin + path;
    const preview = path.startsWith('/work/') && screenshots[path.slice(6)]?.[0];
    const title = path === '/' ? name : name + ' | ' + profile.name;
    const person = { '@type': 'Person', name: profile.name, url: origin, sameAs: [profile.github, profile.linkedin] };
    const schema = article ? { '@type': 'Article', headline: name, datePublished: article.date, dateModified: article.updatedAt, author: person, url } : person;
    const head = renderToString(<>
      <title>{title}</title>
      <meta name="description" content={description}/>
      <meta property="og:title" content={title}/>
      <meta property="og:description" content={description}/>
      <meta property="og:type" content={article ? 'article' : 'website'}/>
      <meta property="og:url" content={url}/>
      <meta property="og:image" content={origin + (preview?.src || '/profile.jpg')}/>
      <meta property="og:image:alt" content={preview?.alt || profile.name}/>
      {path === '/404' ? <meta name="robots" content="noindex"/> : <link rel="canonical" href={url}/>}
      {(path === '/' || article) && <script type="application/ld+json">{JSON.stringify({'@context':'https://schema.org', ...schema}).replaceAll('<','\\u003c')}</script>}
    </>);
    return { path, url, head, html: renderToString(<App url={path}/>) };
  });
}
