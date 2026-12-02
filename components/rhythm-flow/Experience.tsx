import Image from "next/image";
import Link from "next/link";
import { Arrow, Signal } from "./graphics";
import EditorialMotion from "./EditorialMotion";
import LeadForm from "./LeadForm";
import Workflow from "./Workflow";
import { copy, type Language } from "./copy";
import { consultingPackages } from "./packages";
import "./rhythm.css";

type Props = {
  lang: Language;
  attribution: Record<string, string>;
  showBrl: boolean;
  consulting?: boolean;
  home?: boolean;
};

export default function Experience({ lang, attribution, showBrl, consulting = false, home = false }: Props) {
  const c = copy[lang];
  const landing = home || process.env.SUNBEAT_RHYTHM_FLOW_ENABLED === "1" ? "/" : "/rhythm-and-flow";
  function href(path: string, targetLang: Language = lang, hash = "") {
    const params = new URLSearchParams({ lang: targetLang, ...attribution });
    return `${path}?${params}${hash}`;
  }

  return <EditorialMotion lang={lang}>
    <a href="#rf-main" className="skip-link">{lang === "pt" ? "Pular para o conteúdo" : "Skip to content"}</a>
    <header className="site-header frame">
      <Link className="wordmark" href={href(landing)} aria-label="Sunbeat">
        <Image src="/rhythm-flow/sunbeat.svg" alt="Sunbeat" width={176} height={44} unoptimized />
      </Link>
      <nav aria-label={lang === "pt" ? "Navegação principal" : "Main navigation"} className="primary-nav">
        <Link href={href(landing, lang, "#tecnologia")}>{c.technology}</Link>
        <Link href={href("/consulting")} aria-current={consulting ? "page" : undefined}>{c.consulting}</Link>
        <Link href="/login">{c.login}</Link>
      </nav>
      <Link className="header-contact rf-locale" href={href(consulting ? "/consulting" : landing, lang === "pt" ? "en" : "pt")} hrefLang={lang === "pt" ? "en" : "pt-BR"}>{c.switch}</Link>
    </header>
    <main id="rf-main" tabIndex={-1}>
      {consulting ? <>
        <section className="consulting rf-consulting-hero">
          <div className="frame" data-editorial>
            <h1 data-enter>{c.headline}</h1>
            <p className="consulting-lede" data-enter>{c.consultingLine}</p>
            <a href="#conversa" className="sb-button sb-button--line">{c.cta}<Arrow diagonal /></a>
          </div>
        </section>
        <section className="consulting">
          <div className="frame method">
            <div className="method-intro"><h2>{c.method}</h2><p>{c.methodIntro}</p></div>
            <div className="method-list"><span className="method-rail" aria-hidden="true" />
              <ol>{c.movements.map(([name, description], i) => <li key={name} className="method-row">
                <span className="method-index" aria-hidden="true">0{i + 1}</span>
                <div><h3>{name}</h3><p>{description}</p></div>
              </li>)}</ol>
            </div>
          </div>
        </section>
        <section className="paper fronts"><div className="frame" data-editorial>
          <h2 data-enter>{c.services}</h2>
          <ul className="rf-services">{c.serviceList.map(service => <li key={service}>{service}</li>)}</ul>
        </div></section>
        <section className="paper pricing rf-prices"><div className="frame" data-editorial>
          <header className="section-intro"><h2 data-enter>{c.scope}</h2><p data-enter>{c.preliminary}</p></header>
          <div className="price-groups">
            {consultingPackages.map((group, index) => <div className="price-group" key={c.packages[index]}>
              <h3>{c.packages[index]}</h3>
              {showBrl ? group.map(item => <details key={item.name}>
                <summary className="sb-accordion-trigger"><span>Sunbeat {item.name}</span></summary>
                <p><strong>{item.price}</strong> · {item.scope}</p>
              </details>) : <ul>{group.map(item => <li key={item.name}>Sunbeat {item.name}</li>)}</ul>}
            </div>)}
          </div>
          <div className="contracting"><dl>{c.contracting.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}</dl></div>
        </div></section>
      </> : <>
        <section className="hero" aria-labelledby="rf-title">
          <div className="hero-body frame">
            <h1 id="rf-title" aria-label={c.hero.join(" ")}>
              <span className="hero-mask" aria-hidden="true"><span className="hero-word">{c.hero[0]}</span></span>
              <span className="hero-mask hero-accent" aria-hidden="true"><span className="hero-word">{c.hero[1]}</span></span>
            </h1>
            <Signal className="hero-signal" />
            <div className="hero-foot">
              <p>{c.positioning}</p>
              <div className="rf-hero-links">
                <a href="#tecnologia" className="sb-button sb-button--solid">{c.experience}<Arrow /></a>
                <a href="#conversa" className="text-link">{c.cta}<Arrow diagonal /></a>
              </div>
            </div>
          </div>
          <div className="hero-rule frame" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        </section>
        <section id="tecnologia" className="ink workflow"><div className="frame">
          <header className="section-intro" data-editorial><h2 data-enter>{c.tech}</h2><p data-enter>{c.techIntro}</p></header>
          <Workflow lang={lang} />
        </div></section>
        <section className="paper fronts"><div className="frame" data-editorial>
          <h2 data-enter>{c.fronts}</h2>
          <div className="front-rows" data-enter>
            <div className="front-row"><h3>Sunbeat Platform</h3><p><strong>{c.platformLine}</strong> {c.platformDescription}</p><a className="text-link" href="#tecnologia">{c.experience}<Arrow diagonal /></a></div>
            <div className="front-row"><h3>Sunbeat Consulting</h3><p><strong>{c.consultingLine}</strong> {c.consultingDescription}</p><Link className="text-link" href={href("/consulting")}>{c.consulting}<Arrow diagonal /></Link></div>
          </div>
        </div></section>
        <section className="paper cases"><div className="frame" data-editorial>
          <header className="section-intro"><h2 data-enter>{c.cases}</h2></header>
          <ul className="case-list rf-services">{c.casesItems.map(([name, description]) => <li key={name}><h3>{name}</h3><p>{description}</p></li>)}</ul>
        </div></section>
      </>}
      <section id="conversa" className="conversation">
        <div className="frame conversation-layout" data-editorial>
          <div><h2 data-enter>{c.contact}</h2><p data-enter>{c.contactIntro}</p></div>
          <LeadForm lang={lang} source={consulting ? "consulting" : "institutional"} preset={consulting ? "consulting" : undefined} attribution={attribution} />
        </div>
      </section>
    </main>
    <footer className="site-footer">
      <div className="frame"><Signal className="footer-signal" variant="saida" />
        <p className="signoff" lang="en">Shine brighter, work smarter.</p>
        <div className="footer-base">
          <Link className="wordmark footer-mark" href={href(landing)} aria-label="Sunbeat">
            <Image src="/rhythm-flow/sunbeat.svg" alt="Sunbeat" width={176} height={44} unoptimized />
          </Link>
          <Link className="text-link" href="/legal/privacy">{c.privacyLink}</Link>
        </div>
      </div>
    </footer>
  </EditorialMotion>;
}
