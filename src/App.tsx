import {useTheatricalMotion} from './motion';
import {ContactLinks} from './ContactLinks';
import {Asset,Header} from './components';
import {translations,type Locale} from './locales';
import {ProjectList} from './ProjectList';
function SkillIcon({index}:{index:number}){const paths:Record<number,string>={0:'M4 5h16v12H4z M8 21h8 M12 17v4',1:'M12 3 3 8l9 5 9-5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',4:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',5:'M4 19V5 M4 19h16 M8 15l4-5 4 2 4-7',6:'m8 6-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',7:'M3 4h18v16H3z M3 9h18 M7 6.5h.01 M10 6.5h.01',8:'M3 3h8v8H3z M13 3h8v8h-8z M3 13h8v8H3z M13 13h8v8h-8z',9:'M8 3h8v18H8z M11 18h2 M3 7h2 M19 7h2',10:'M4 4h16v12H9l-5 5z M8 8h8 M8 12h5',11:'M12 2 22 7v10l-10 5-10-5V7z M2 7l10 5 10-5 M12 12v10',12:'M4 20V4h16 M4 16l5-5 4 3 7-8',13:'M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M3 11h18 M12 9v6 M7 21l5-6 5 6'};return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[index]}/></svg>}
export default function App({locale}:{locale:Locale}) {
 useTheatricalMotion();
 const t=translations[locale];
 return <><a className="skip" href="#main">{t.skip}</a><Header locale={locale} t={t}/><main id="main">
 <section className="hero" aria-labelledby="hero-title">
  <div className="hero-atmosphere" aria-hidden="true"><span className="hero-orbit hero-orbit-one"/><span className="hero-orbit hero-orbit-two"/>{Array.from({length:12},(_,i)=><i key={i} className={"hero-star hero-star-"+i}>✦</i>)}</div><div className="hero-inner">
   <div className="hero-copy">
    <p className="welcome">{t.welcome}</p>
    <h1 id="hero-title"><span className="designer-name">{locale==="pt-br"?<>Product Designer do discovery à <em>implementação.</em></>:locale==="es"?<>Diseñadora de producto, del discovery a la <em>implementación.</em></>:<>Product Designer from discovery to <em>implementation.</em></>}</span></h1>
    <p className="hero-role">Trícia Linewberg · {locale==='es'?'Diseñadora de producto y UX/UI':'Product & UX/UI Designer'}</p><p className="hero-subtitle">{locale==="pt-br"?"Pesquisa, estratégia, interfaces e design systems para produtos e experiências digitais.":locale==="es"?"Investigación, estrategia, interfaces y sistemas de diseño para productos y experiencias digitales.":"Research, strategy, interfaces and design systems for digital products and experiences."}</p>
    <a className="ticket" href="#projects" aria-label={t.ticket}><span className="ticket-label">ADMIT ONE</span></a>
   </div>
   <figure className="portrait"><span className="portrait-crown" aria-hidden="true">✧</span><Asset src="/images/%232a1a30%20(8).png" alt={t.portrait} fallback={t.missingPortrait} priority/><span className="portrait-foot" aria-hidden="true">✦</span></figure>
  </div>
 <div className="credibility"><div className="marquee-window"><div className="marquee-track">{[0,1].map(copy=><ul key={copy} aria-hidden={copy===1?true:undefined}>{[t.skills[1],t.skills[0],t.skills[6],'React · TypeScript · JavaScript · CSS',t.experience,t.featured,t.skills[3]].map(item=><li key={item}>{item}<span className="marquee-magic" aria-hidden="true">✦</span></li>)}</ul>)}</div></div></div>
 </section>
 <section className="works" id="projects" aria-labelledby="works-title">
  <div className="works-inner"><div className="section-heading works-editorial"><p className="works-kicker">{locale==='pt-br'?'Portfólio selecionado':locale==='es'?'Portafolio seleccionado':'Selected work'}</p><h2 id="works-title">{t.works}</h2><p className="works-disciplines">{locale==='pt-br'?'Design · Estratégia · Tecnologia':locale==='es'?'Diseño · Estrategia · Tecnología':'Design · Strategy · Technology'}</p></div>
  <ProjectList t={t} locale={locale}/></div>
 </section>
 <section className="about" id="about" aria-labelledby="about-title">
  <div className="about-inner">
   <div className="about-trajectory"><h2 id="about-title" className="trajectory-label">{locale==='pt-br'?'Trajetória profissional':locale==='es'?'Trayectoria profesional':'Professional journey'}</h2><strong>{t.skills[2]}</strong><p>{t.skills[3]}</p></div><h3 className="competency-heading">{t.skillsTitle}</h3><ul className="competencies" aria-label={t.skillsTitle}>{[1,0,6,5,7,4].map((i)=><li key={i}><span className="skill-medallion"><SkillIcon index={i}/></span><span>{t.skills[i]}</span></li>)}{(locale==="pt-br"?["Design Systems","Prototipagem interativa","UX Writing","Experiências 3D","Estratégia de produto","Design acessível"]:locale==="es"?["Sistemas de diseño","Prototipado interactivo","UX Writing","Experiencias 3D","Estrategia de producto","Diseño accesible"]:["Design Systems","Interactive prototyping","UX Writing","3D experiences","Product strategy","Accessible design"]).map((skill,i)=><li key={skill}><span className="skill-medallion"><SkillIcon index={i+8}/></span><span>{skill}</span></li>)}</ul>
   <section className="about-achievements" aria-labelledby="awards-title"><h3 id="awards-title">{t.recognition}</h3><div className="about-awards">{t.awards.map((a,i)=><div className="about-award" key={i}><p className="award-placement">{a}</p><h4>{t.awardNames[i]}</h4><p className="award-detail">{t.awardsDetail[i]}</p></div>)}</div></section>
  </div>
 </section>
 <section className="contact" id="contact" aria-label={t.nav[2]}><div className="contact-inner"><div className="contact-ornament" aria-hidden="true">✧ ─── ✦ ─── ✧</div><h2>{t.nav[2]}</h2><p className="contact-invitation">{t.contactBody}</p><ContactLinks t={t}/><div className="contact-ornament contact-ornament-bottom" aria-hidden="true">✧ ─── ✦ ─── ✧</div></div></section>
 </main><footer className="footer"><span aria-hidden="true">✦</span><strong>Trícia Linewberg</strong></footer></>
}
