import {useEffect,useRef,useState} from 'react';
import type {CSSProperties} from 'react';
import {Asset} from './components';
import type {Copy,Locale} from './locales';
import {projects} from './projects';

type Resource={kind:'demo'|'case'|'design'|'github'|'storybook';url?:string};
const config=[
 {id:'satra-wallet',color:'#a8bfd6',ink:'#172d48',wide:true,resources:[{kind:'case'},{kind:'design',url:'https://www.figma.com/design/mlmBUPPxBlezY2NFeIKWrB/'},{kind:'github',url:'https://github.com/tricialinewberg/SATRAWALLET'}]},
 {id:'ifood-drone',color:'#ad172b',ink:'#fff',resources:[{kind:'demo'},{kind:'design',url:'https://www.figma.com/design/m3vodx4bw6YMFY6prJYRWi/'},{kind:'github',url:'https://github.com/tricialinewberg/ifood-drone-conceito'}]},
 {id:'agrofield',color:'#294d36',ink:'#fff',resources:[{kind:'demo'},{kind:'design',url:'https://www.figma.com/design/RkvdVt8YDMc5H7oYUA5c0N/'}]},
 {id:'aquawatch',color:'#0d3044',ink:'#fff',wide:true,resources:[{kind:'demo'},{kind:'design',url:'https://www.figma.com/design/SfCZ282jGtmuRXsWhNgRkk/'},{kind:'github',url:'https://github.com/tricialinewberg/CaseStudyWearOS'}]},
 {id:'once-upon-a-bitcoin',color:'#e9c8a2',ink:'#492e1b',resources:[{kind:'demo'},{kind:'design',url:'https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/'},{kind:'storybook',url:'https://once-upon-a-bitcoin-storybook.vercel.app/'},{kind:'github',url:'https://github.com/tricialinewberg/once-upon-a-bitcoin'}]},
 {id:'bitcoin-beauty-school',color:'#943d58',ink:'#fff',resources:[{kind:'case'},{kind:'design',url:'https://www.figma.com/design/8s38gKBjlSFw2vvFAToxmW/'},{kind:'github',url:'https://github.com/tricialinewberg/Bitcoin-Beauty-School'}]},
 {id:'acotar-atlas',color:'#101d2a',ink:'#f3e5c4',wide:true,resources:[{kind:'demo',url:'https://acotar-atlas.vercel.app/'},{kind:'design'}]},
 {id:'sena-pinheiro',color:'#253345',ink:'#fff',resources:[{kind:'demo'},{kind:'design'}]}
] as const satisfies readonly {id:string;color:string;ink:string;wide?:boolean;resources:readonly Resource[]}[];
const labels={
 'pt-br':{demo:'Explorar experiência',case:'Ver case no Behance',design:'Design System no Figma',github:'Código no GitHub',storybook:'Storybook',soon:'Em breve',details:'Ver detalhes',acotar:'Atlas literário 3D interativo, com exploração e controle de spoilers. Projeto de fãs independente, não oficial e sem fins comerciais.'},
 en:{demo:'Explore experience',case:'View Behance case',design:'Design System in Figma',github:'Source on GitHub',storybook:'Storybook',soon:'Coming soon',details:'View details',acotar:'Interactive 3D literary atlas with exploration and spoiler controls. Independent, unofficial, non-commercial fan project.'},
 es:{demo:'Explorar experiencia',case:'Ver caso en Behance',design:'Sistema de diseño en Figma',github:'Código en GitHub',storybook:'Storybook',soon:'Próximamente',details:'Ver detalles',acotar:'Atlas literario 3D interactivo con exploración y control de spoilers. Proyecto de fans independiente, no oficial y sin fines comerciales.'}
};
const detailImages:Record<string,string[]> = {"satra-wallet":["https://raw.githubusercontent.com/tricialinewberg/SATRAWALLET/main/assets/screens/HOME.png","https://raw.githubusercontent.com/tricialinewberg/SATRAWALLET/main/assets/screens/MENU.png","https://raw.githubusercontent.com/tricialinewberg/SATRAWALLET/main/assets/screens/RECEBER%20QRCODE.png"],"bitcoin-beauty-school":["https://raw.githubusercontent.com/tricialinewberg/Bitcoin-Beauty-School/main/design/screens/Onboarding%201.png","https://raw.githubusercontent.com/tricialinewberg/Bitcoin-Beauty-School/main/design/screens/Home.png","https://raw.githubusercontent.com/tricialinewberg/Bitcoin-Beauty-School/main/design/screens/Belle%20Chat.png"],"aquawatch":["https://raw.githubusercontent.com/tricialinewberg/CaseStudyWearOS/main/assets/screen1.png","https://raw.githubusercontent.com/tricialinewberg/CaseStudyWearOS/main/assets/screen2.png","https://raw.githubusercontent.com/tricialinewberg/CaseStudyWearOS/main/assets/screen3.png"],"ifood-drone":["https://raw.githubusercontent.com/tricialinewberg/ifood-drone-conceito/main/public/portfolio/consumer.webp"],"once-upon-a-bitcoin":["https://raw.githubusercontent.com/tricialinewberg/once-upon-a-bitcoin/main/docs/design-system/references/homepage-1440.png"]};
const categories=['Product Design · Fintech','Service Design · Product Strategy','Product Design · B2B SaaS','Wearable UX · Product Design','Design System · Educational UX','Mobile · Conversational UX','Immersive Design · Web 3D','Web Design · Front-end'];
export function ProjectList({t,locale}:{t:Copy;locale:Locale}){
 const [active,setActive]=useState<number|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLButtonElement|null>(null);
 const [opening,setOpening]=useState<number|null>(null);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current!==null)clearTimeout(timer.current);},[]);
 const l=labels[locale];
 const items=config.map((c,i)=>{
  const index=projects.findIndex(p=>p.id===c.id);
  const p=projects[index];
  return {config:c,name:p?.name??'The ACOTAR Atlas',image:p?.image??null,url:p?.url??'https://acotar-atlas.vercel.app/',description:p?t.descriptions[index]:l.acotar,category:categories[i]};
 });
 const selected=active===null?null:items[active];
 useEffect(()=>{if(active!==null&&!dialog.current?.open){dialog.current?.showModal();dialog.current?.querySelector<HTMLButtonElement>('.dialog-close')?.focus();}},[active]);
 return <><div className="project-list bento-grid">{items.map((p,i)=><article key={p.config.id} className={'bento-item bento--'+p.config.id+' '+('wide' in p.config?'bento-wide':'')} style={{'--project-color':p.config.color,'--project-ink':p.config.ink} as CSSProperties}>
 <button className={`bento-trigger ${opening===i?'is-opening':''}`} type="button" aria-haspopup="dialog" aria-label={p.name+' — '+l.details} onClick={e=>{if(timer.current!==null)return;trigger.current=e.currentTarget;if(matchMedia("(prefers-reduced-motion: reduce)").matches){setActive(i);return;}setOpening(i);timer.current=setTimeout(()=>{setOpening(null);setActive(i);timer.current=null;},380);}}>
 {p.image?<div className="bento-art"><Asset src={p.image} alt="" fallback={t.missingCover}/></div>:<div className="bento-art atlas-placeholder" aria-hidden="true"><span>✦</span><span>THE ACOTAR ATLAS</span></div>}
 <div className="bento-copy"><span className="bento-category">{p.category}</span><h3>{p.name}</h3>{i===0&&<span className="bento-award">{t.featured}</span>}<span className="bento-action">{l.details} <span aria-hidden="true">＋</span></span></div>
 <span className="card-reveal" aria-hidden="true">{Array.from({length:9},(_,j)=><i key={j} style={{"--spark-angle":`${j*40}deg`,"--spark-delay":`${j%3*25}ms`} as CSSProperties}>✦</i>)}</span></button></article>)}<div className="bento-soon"><span aria-hidden="true">✧</span><span>{l.soon}</span></div></div>
 <dialog ref={dialog} className={`project-dialog ${selected?'dialog--'+selected.config.id:''}`} aria-labelledby="project-dialog-title" onClose={()=>{setActive(null);trigger.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>
 {selected&&<div className="project-dialog-inner"><button className="dialog-close" type="button" aria-label={t.close} onClick={()=>dialog.current?.close()}>×</button><div className={`dialog-art ${detailImages[selected.config.id]?.length>1?"dialog-gallery":""}`} style={{background:selected.config.color}}>{detailImages[selected.config.id]?detailImages[selected.config.id].map((src,i)=><Asset key={src} src={src} alt={`${selected.name} — ${i+1}`} fallback={t.missingCover}/>):selected.image?<Asset src={selected.image} alt="" fallback={t.missingCover}/>:<span aria-hidden="true">✦</span>}</div><div className="dialog-content"><div className="dialog-ornament" aria-hidden="true">✧ ── ✦ ── ✧</div><p className="dialog-category">{selected.category}</p><h2 id="project-dialog-title">{selected.name}</h2><p className="dialog-description">{selected.description}</p><div className="dialog-resources">{(selected.config.resources as readonly Resource[]).map(r=>{const url=r.url??(r.kind==='demo'||r.kind==='case'?selected.url:undefined);return url?<a key={r.kind} href={url} target="_blank" rel="noopener noreferrer"><span className="resource-label"><span className="resource-icon" aria-hidden="true">{({demo:"▷",case:"▤",design:"◇",github:"⌘",storybook:"▧"})[r.kind]}</span>{l[r.kind]}</span><span aria-hidden="true">↗</span><span className="sr-only"> — {t.newTab}</span></a>:<div key={r.kind} className="resource-unavailable">{l[r.kind]} <small>{l.soon}</small></div>;})}</div></div></div>}
 </dialog></>;
}
