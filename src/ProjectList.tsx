import {Asset} from './components';
import type {Copy,Locale} from './locales';
import {projects} from './projects';

const bitcoinLinks = {
 'pt-br': {design:'Design System no Figma',storybook:'Storybook',github:'Código no GitHub',label:'Recursos do projeto'},
 en: {design:'Design System in Figma',storybook:'Storybook',github:'Source on GitHub',label:'Project resources'},
 es: {design:'Sistema de diseño en Figma',storybook:'Storybook',github:'Código en GitHub',label:'Recursos del proyecto'},
} satisfies Record<Locale,{design:string;storybook:string;github:string;label:string}>;

const projectCategories = {
  "satra-wallet": {
    "pt-br": "1º lugar no Hack4Freedom · Mobile App",
    "en": "1st place at Hack4Freedom · Mobile App",
    "es": "1.er lugar en Hack4Freedom · App móvil"
  },
  "agrofield": {
    "pt-br": "Product Design · B2B SaaS · Design System",
    "en": "Product Design · B2B SaaS · Design System",
    "es": "Diseño de producto · SaaS B2B · Sistema de diseño"
  },
  "aquawatch": {
    "pt-br": "Wearable UX · Product Design",
    "en": "Wearable UX · Product Design",
    "es": "UX para wearables · Diseño de producto"
  },
  "ifood-drone": {
    "pt-br": "Inovação · Estratégia de Produto",
    "en": "Innovation · Product Strategy",
    "es": "Innovación · Estrategia de producto"
  },
  "once-upon-a-bitcoin": {
    "pt-br": "Design System · Design to Code",
    "en": "Design System · Design to Code",
    "es": "Sistema de diseño · Diseño a código"
  },
  "avec-redesign": {
    "pt-br": "Auditoria de Usabilidade · UX/UI Redesign",
    "en": "Usability Audit · UX/UI Redesign",
    "es": "Auditoría de usabilidad · Rediseño UX/UI"
  },
  "bitcoin-beauty-school": {
    "pt-br": "UX Educacional · Design Conversacional",
    "en": "Educational UX · Conversational Design",
    "es": "UX educativa · Diseño conversacional"
  },
  "sena-pinheiro": {
    "pt-br": "Web Design · Desenvolvimento Front-end",
    "en": "Web Design · Front-end Development",
    "es": "Diseño web · Desarrollo front-end"
  }
} satisfies Record<(typeof projects)[number]['id'], Record<Locale,string>>;

/** Projects with multiple destinations use separate, keyboard-accessible links. */
export function ProjectList({t,locale}:{t:Copy;locale:Locale}) {
 return (
  <div className="project-list">{projects.map((p,i)=><article className={`project project--${p.id}`} key={p.id}>
   {p.id==='satra-wallet'?<div className="project-link">
    <a className="project-image" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.cover} ${p.name} — ${t.viewCase} — ${t.newTab}`}><Asset src={p.image} alt="" fallback={t.missingCover}/></a>
    <div className="project-copy"><p className="project-category">{projectCategories[p.id][locale]}</p><h3 id={`${p.id}-title`}>{p.name}</h3><p>{t.descriptions[i]}</p>
     <a className="case-link" href={p.url} target="_blank" rel="noopener noreferrer">{t.viewCase}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>
     <div className="project-actions bitcoin-resources satra-resources" role="group" aria-label={bitcoinLinks[locale].label}>
      {([{label:bitcoinLinks[locale].github,url:'https://github.com/tricialinewberg/SATRAWALLET'},{label:bitcoinLinks[locale].design,url:'https://www.figma.com/design/mlmBUPPxBlezY2NFeIKWrB/'}]).map(link=><a key={link.url} className="case-link" href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>)}
     </div>
    </div>
   </div>:p.id==='bitcoin-beauty-school'?<div className="project-link">
    <a className="project-image" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.cover} ${p.name} — ${t.viewCase} — ${t.newTab}`}><Asset src={p.image} alt="" fallback={t.missingCover}/></a>
    <div className="project-copy"><p className="project-category">{projectCategories[p.id][locale]}</p><h3 id={`${p.id}-title`}>{p.name}</h3><p>{t.descriptions[i]}</p>
     <a className="case-link" href={p.url} target="_blank" rel="noopener noreferrer">{t.viewCase}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>
     <div className="project-actions bitcoin-resources beauty-resources" role="group" aria-label={bitcoinLinks[locale].label}>
      {([{label:bitcoinLinks[locale].github,url:'https://github.com/tricialinewberg/Bitcoin-Beauty-School'},{label:bitcoinLinks[locale].design,url:'https://www.figma.com/design/8s38gKBjlSFw2vvFAToxmW/'}]).map(link=><a key={link.url} className="case-link" href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>)}
     </div>
    </div>
   </div>:p.id==='once-upon-a-bitcoin'?<div className="project-link">
    <a className="project-image" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.cover} ${p.name} — ${t.exploreWebsite} — ${t.newTab}`}><Asset src={p.image} alt="" fallback={t.missingCover}/></a>
    <div className="project-copy"><p className="project-category">{projectCategories[p.id][locale]}</p><h3 id={`${p.id}-title`}>{p.name}</h3><p>{t.descriptions[i]}</p>
     <a className="case-link" href={p.url} target="_blank" rel="noopener noreferrer">{t.exploreWebsite}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>
     <div className="project-actions bitcoin-resources" role="group" aria-label={bitcoinLinks[locale].label}>
      {([{label:bitcoinLinks[locale].design,url:'https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=96-1619'},{label:bitcoinLinks[locale].storybook,url:'https://once-upon-a-bitcoin-storybook.vercel.app/'},{label:bitcoinLinks[locale].github,url:'https://github.com/tricialinewberg/once-upon-a-bitcoin'}]).map(link=><a key={link.url} className="case-link" href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>)}
     </div>
    </div>
   </div>:p.id==='agrofield'?<div className="project-link">
    <a className="project-image" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.cover} ${p.name} — ${t.exploreProject} — ${t.newTab}`}><Asset src={p.image} alt="" fallback={t.missingCover}/></a>
    <div className="project-copy"><p className="project-category">{projectCategories[p.id][locale]}</p><h3 id={`${p.id}-title`}>{p.name}</h3><p>{t.descriptions[i]}</p>
     <a className="case-link" href={p.url} target="_blank" rel="noopener noreferrer">{t.exploreProject}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>
     <div className="project-actions bitcoin-resources" role="group" aria-label={bitcoinLinks[locale].label}>
       <a className="case-link" href="https://www.figma.com/design/RkvdVt8YDMc5H7oYUA5c0N/" target="_blank" rel="noopener noreferrer">{bitcoinLinks[locale].design}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>
     </div>
    </div>
   </div>:p.id==='aquawatch'?<div className="project-link">
<a className="project-image" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.cover} ${p.name} — ${t.exploreProject} — ${t.newTab}`}><Asset src={p.image} alt="" fallback={t.missingCover}/></a>
<div className="project-copy"><p className="project-category">{projectCategories[p.id][locale]}</p><h3 id={`${p.id}-title`}>{p.name}</h3><p>{t.descriptions[i]}</p>
<a className="case-link" href={p.url} target="_blank" rel="noopener noreferrer">{{'pt-br':'Testar protótipo',en:'Try interactive prototype',es:'Probar prototipo'}[locale]}<span aria-hidden="true">↗</span><span className="sr-only"> — {t.newTab}</span></a>
<div className="project-actions bitcoin-resources" role="group" aria-label={bitcoinLinks[locale].label}>
{([{label:bitcoinLinks[locale].design,url:'https://www.figma.com/design/SfCZ282jGtmuRXsWhNgRkk/'},{label:bitcoinLinks[locale].github,url:'https://github.com/tricialinewberg/CaseStudyWearOS'}]).map(link=><a key={link.url} className="case-link" href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>)}
</div></div></div>:p.id==='ifood-drone'?<div className="project-link">
     <a className="project-image" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.cover} ${p.name} — ${t.exploreProject} — ${t.newTab}`}><Asset src={p.image} alt="" fallback={t.missingCover}/></a>
     <div className="project-copy"><p className="project-category">{projectCategories[p.id][locale]}</p><h3 id={`${p.id}-title`}>{p.name}</h3><p>{t.descriptions[i]}</p>
      <a className="case-link" href={p.url} target="_blank" rel="noopener noreferrer">{t.exploreProject}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>
      <div className="project-actions bitcoin-resources" role="group" aria-label={bitcoinLinks[locale].label}>
       <a className="case-link" href="https://www.figma.com/design/m3vodx4bw6YMFY6prJYRWi/" target="_blank" rel="noopener noreferrer">{bitcoinLinks[locale].design}<span aria-hidden="true">↗</span><span className="sr-only"> — {p.name} — {t.newTab}</span></a>
      </div>
     </div>
    </div>:<a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer" aria-labelledby={`${p.id}-title ${p.id}-link`}>
    <div className="project-image"><Asset src={p.image} alt="" fallback={t.missingCover}/></div>
    <div className="project-copy"><p className="project-category">{projectCategories[p.id][locale]}</p><h3 id={`${p.id}-title`}>{p.name}</h3><p>{t.descriptions[i]}</p><span className="case-link" id={`${p.id}-link`}>{p.id==='sena-pinheiro'?t.exploreWebsite:t.view}<span aria-hidden="true">↗</span><span className="sr-only"> — {t.newTab}</span></span></div>
   </a>}
  </article>)}</div>
 );
}
