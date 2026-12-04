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
    <p className="hero-subtitle">{t.subtitle}</p>
    <a className="ticket" href="#projects" aria-label={t.ticket}><span className="ticket-label">ADMIT ONE</span></a>
   <a className="hero-hire" href="#contact">{t.hire}</a>
   </div>
   <figure className="portrait"><Asset src="/images/%232a1a30%20(8).png" alt={t.portrait} fallback={t.missingPortrait} priority/></figure>
  </div>
 </section>
 <div className="credibility"><ul><li>{t.experience}</li><li>{t.featured}</li><li>{t.skills[3]}</li></ul></div>
 <section className="works" id="projects" aria-labelledby="works-title">
  <div className="works-inner"><div className="section-heading"><h2 id="works-title">{t.works}</h2><p>{t.worksIntro}</p></div>
  <ProjectList t={t}/></div>
 </section>
 <section className="services" aria-labelledby="services-title"><div className="works-inner"><h2 id="services-title">{t.servicesTitle}</h2><ul>{t.services.map(s=><li key={s}>{s}</li>)}</ul></div></section>
 <section className="about" id="about" aria-labelledby="about-title">
  <div className="about-inner">
   <div className="about-intro"><h2 id="about-title">{t.about}</h2><p className="about-lead">{t.aboutLead}</p></div>
   <ul className="competencies" aria-label={t.skillsTitle}>{t.skills.map(s=><li key={s}>{s}</li>)}</ul>
   <section className="about-achievements" aria-labelledby="awards-title"><h3 id="awards-title">{t.recognition}</h3><div className="about-awards">{t.awards.map((a,i)=><div className="about-award" key={i}><p className="award-placement">{a}</p><h4>{t.awardNames[i]}</h4><p className="award-detail">{t.awardsDetail[i]}</p></div>)}</div></section>
  </div>
 </section>
 <section className="contact" id="contact" aria-label={t.nav[2]}><div className="contact-inner"><h2>{t.contact}</h2><p className="contact-invitation">{t.contactBody}</p><ContactLinks t={t}/></div></section>
 </main><footer className="footer">Trícia Linewberg</footer></>
}
