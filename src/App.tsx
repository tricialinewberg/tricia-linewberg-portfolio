import {useTheatricalMotion} from './motion';
import {ContactLinks} from './ContactLinks';
import {Asset,Header} from './components';
import {translations,type Locale} from './locales';
import {ProjectList} from './ProjectList';
export default function App({locale}:{locale:Locale}) {
 useTheatricalMotion();
 const t=translations[locale];
 return <><a className="skip" href="#main">{t.skip}</a><Header locale={locale} t={t}/><main id="main">
 <section className="hero" aria-labelledby="hero-title">
  <div className="hero-inner">
   <div className="hero-copy">
    <p className="welcome">{t.welcome}</p>
    <h1 id="hero-title"><span className="intro">{t.intro}</span>{' '}<span className="designer-name">Trícia Linewberg.</span></h1>
    <p className="hero-role">{locale==='es'?'Diseñadora de producto y UX/UI':'Product & UX/UI Designer'}</p><p className="hero-subtitle">{t.subtitle}</p>
    <a className="ticket" href="#projects" aria-label={t.ticket}><span className="ticket-label">ADMIT ONE</span></a>
   </div>
   <figure className="portrait"><Asset src="/images/%232a1a30%20(8).png" alt={t.portrait} fallback={t.missingPortrait} priority/></figure>
  </div>
 </section>
 <div className="credibility"><input className="marquee-pause" type="checkbox" id="marquee-pause"/><label className="marquee-control" htmlFor="marquee-pause" title={t.pauseMotion}><span aria-hidden="true">Ⅱ</span><span className="sr-only">{t.pauseMotion}</span></label><div className="marquee-window"><div className="marquee-track">{[0,1].map(copy=><ul key={copy} aria-hidden={copy===1?true:undefined}>{[t.skills[1],t.skills[0],t.skills[6],'React · TypeScript · JavaScript · CSS',t.experience,t.featured,t.skills[3]].map(item=><li key={item}>{item}<span className="marquee-magic" aria-hidden="true">✦</span></li>)}</ul>)}</div></div></div>
 <section className="works" id="projects" aria-labelledby="works-title">
  <div className="works-inner"><div className="section-heading"><h2 id="works-title">{t.works}</h2><p>{t.worksIntro}</p></div>
  <ProjectList t={t} locale={locale}/></div>
 </section>
 <section className="about" id="about" aria-labelledby="about-title">
  <div className="about-inner">
   <div className="about-intro"><h2 id="about-title">{t.about}</h2><p className="about-lead">{t.aboutLead}</p></div>
   <ul className="competencies" aria-label={t.skillsTitle}>{t.skills.map(s=><li key={s}>{s}</li>)}</ul>
   <section className="about-achievements" aria-labelledby="awards-title"><h3 id="awards-title">{t.recognition}</h3><div className="about-awards">{t.awards.map((a,i)=><div className="about-award" key={i}><span className="award-emblem" aria-hidden="true">✦</span><p className="award-placement">{a}</p><h4>{t.awardNames[i]}</h4><p className="award-detail">{t.awardsDetail[i]}</p></div>)}</div></section>
  </div>
 </section>
 <section className="contact" id="contact" aria-label={t.nav[2]}><div className="contact-inner"><h2>{t.nav[2]}</h2><p className="contact-invitation">{t.contactBody}</p><ContactLinks t={t}/></div></section>
 </main><footer className="footer"><span aria-hidden="true">✦</span><strong>Trícia Linewberg</strong><p>{t.footer}</p></footer></>
}
