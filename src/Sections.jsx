import { Heading, section, reveal } from './shared'
import Game from './Game'

const technologies = ["Golang","Gin","Laravel","Vue.js","PHP","JS","Flutter","REST API","PostgreSQL","MySQL","MongoDB","Firebase","Docker","Git","C++","Java","System Analysis","Networking"]

function SocialLinks({ contact }) {
  const link = contact ? 'size-[42px] border border-white/12 text-white transition-all duration-[350ms] hover:bg-accent hover:border-accent hover:text-ink hover:-translate-y-1 [&_svg]:size-4' : 'size-[46px] border-[1.5px] border-ink text-ink transition-all duration-[400ms] hover:bg-ink hover:text-light hover:translate-x-1.5 hover:rotate-[8deg] [&_svg]:size-[18px] max-desktop:size-10 max-tablet:size-9 max-tablet:text-[#75c943] max-tablet:border-[#75c943] max-tablet:hover:bg-[#75c943] max-tablet:hover:text-ink'
  return (
    <div className={contact ? 'cta-socials flex gap-3 mt-6' : 'socials absolute left-12 top-1/2 -translate-y-1/2 z-[5] flex flex-col gap-[18px] max-desktop:left-6 max-tablet:top-[calc(25vw+86px)] max-tablet:left-1/2 max-tablet:translate-y-0 max-tablet:-translate-x-1/2 max-tablet:flex-row max-tablet:gap-2.5'}>
      <a className={link + " grid place-items-center rounded-full"} href="https://www.linkedin.com/in/raflirr70" target="_blank" rel="noopener" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.31h4.52V24H.24V8.31zm8.1 0h4.33v2.14h.06c.6-1.14 2.08-2.34 4.28-2.34 4.57 0 5.42 3.01 5.42 6.92V24h-4.52v-8.1c0-1.93-.04-4.42-2.69-4.42-2.7 0-3.11 2.11-3.11 4.28V24H8.34V8.31z"/></svg>
      </a>
      <a className={link + " grid place-items-center rounded-full"} href="https://github.com/raflirr70" target="_blank" rel="noopener" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.3-3.3c-.1-.3-.6-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.5 11.5 0 0 1 6.1 0c2.3-1.6 3.4-1.3 3.4-1.3.7 1.7.2 3 .1 3.3a4.7 4.7 0 0 1 1.3 3.3c0 4.7-2.9 5.7-5.6 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"/></svg>
      </a>
      <a className={link + " grid place-items-center rounded-full"} href="https://www.instagram.com/rafli.rr70" target="_blank" rel="noopener" aria-label="Instagram">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.2"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.7" cy="6.3" r="1.3" fill="currentColor" stroke="none"/></svg>
      </a>
    </div>
  )
}

export function Home() {
  return (
<section id="profile" className={section + ' h-screen overflow-hidden bg-light text-ink flex flex-col justify-center'}>
  <div className="hero relative flex w-full flex-col justify-center h-screen min-h-screen py-20 max-tablet:h-svh max-tablet:min-h-svh">
    <div className="name absolute top-[15%] left-[9%] z-[1] font-display font-normal leading-[.82] tracking-[-.04em] text-[clamp(64px,12.5vw,150px)] uppercase max-desktop:text-[clamp(58px,17vw,110px)] max-tablet:top-[76px] max-tablet:left-1/2 max-tablet:w-full max-tablet:-translate-x-1/2 max-tablet:z-[4] max-tablet:text-center max-tablet:text-[clamp(48px,14.5vw,84px)] max-tablet:leading-[.84] max-tablet:tracking-[-.05em]">
      <span className={`${reveal} line1 block text-light font-bold [-webkit-text-stroke:3px_var(--color-ink)] [paint-order:stroke_fill] max-tablet:mx-auto max-tablet:[-webkit-text-stroke:2.5px_var(--color-ink)]`}>Rafli</span>
      <span className={`${reveal} line2 block mt-[.12em] ml-[10%] text-ink font-bold max-tablet:mx-auto max-tablet:mt-[.04em]`}>Radiansyah</span>
    </div>

    <div className={`${reveal} hero-abs absolute inset-0 grid items-end justify-items-center z-[2] pointer-events-none`}>
      <img className="portrait w-[clamp(340px,36vw,600px)] aspect-[4/5] object-cover object-top grayscale contrast-[1.06] max-desktop:w-[clamp(220px,52vw,340px)] max-tablet:w-[min(100vw,440px)] max-tablet:max-h-[68svh] max-tablet:object-contain max-tablet:object-bottom"
        src="img/Rafli1.png"
        alt="Rafli Radiansyah" />
    </div>

    <div className={`${reveal} hero-meta absolute right-12 bottom-[13vh] text-right z-[3] max-w-[360px] before:block before:h-[3px] before:w-[42px] before:mb-3.5 before:ml-auto before:bg-ink max-desktop:right-6 max-desktop:bottom-[22vh] max-desktop:max-w-[min(320px,70vw)] max-desktop:text-left max-desktop:before:ml-0 max-tablet:top-[calc(25vw+130px)] max-tablet:bottom-auto max-tablet:inset-x-3 max-tablet:max-w-none max-tablet:p-2 max-tablet:text-center max-tablet:z-[4] max-tablet:bg-light/84 max-tablet:rounded-[10px] max-tablet:backdrop-blur-[4px] max-tablet:before:mx-auto max-tablet:before:mb-2`}>
      <div className="role font-display text-[clamp(22px,1.8vw,30px)] font-bold tracking-[.12em] mb-2 flex items-center gap-3.5 justify-end max-desktop:justify-start max-tablet:justify-center max-tablet:text-[clamp(18px,5vw,23px)] max-tablet:tracking-[.08em]">WEB DEVELOPER</div>
      <p className="max-w-[340px] ml-auto text-ink/60 opacity-85 text-[clamp(14px,1.05vw,17px)] leading-[1.6] max-desktop:ml-0 max-tablet:mx-auto max-tablet:max-w-[320px] max-tablet:text-[13px]">developing scalable, reliable, and<br />user-friendly web applications</p>
    </div>

    <SocialLinks contact={false} />
  </div>
</section>
  )
}

export function Labs() {
  return (
<section id="thelab-playground" className={section + ' lab-slide lab-playground h-screen overflow-hidden flex items-center py-[76px] bg-[radial-gradient(circle_at_78%_55%,#292931_0,transparent_42%),var(--color-dark)] text-light max-desktop:h-auto max-desktop:overflow-visible max-desktop:pt-24 max-desktop:pb-[60px]'}>
  <div className="wrap max-w-[1400px] mx-auto px-12 max-desktop:px-6">
    <Heading title="THE LABS" labs />
    <div className="labs-layout grid grid-cols-[1.5fr_1.22fr] items-start gap-[clamp(26px,5vw,72px)] max-desktop:grid-cols-1 max-desktop:gap-[22px]">
      <aside className="labs-list border-t border-white/12" aria-label="Experiment list">
        <div className="labs-list-head flex justify-between py-3.5 px-1 text-white/45 font-mono font-medium text-[10px] tracking-[1.8px]"><span>EXPERIMENTS</span><span>01</span></div>
        <button className="labs-item active grid w-full grid-cols-[30px_minmax(0,1fr)_auto_14px] items-center gap-[9px] py-[13px] px-[9px] text-left text-light bg-white/[.055] border-t border-accent cursor-pointer max-desktop:px-2 max-tablet:grid-cols-[24px_minmax(0,1fr)_auto_12px] max-tablet:gap-1.5 max-phone:grid-cols-[22px_minmax(0,1fr)_12px]" type="button" aria-current="true">
          <span className="labs-item-number text-accent font-mono font-medium text-[11px]">01</span>
          <span className="labs-item-copy grid gap-[5px] min-w-0 [&_strong]:font-display [&_strong]:font-semibold [&_strong]:text-[14px] [&_small]:font-mono [&_small]:text-[10px] [&_small]:text-white/55"><strong>The Last CMD: Repeat</strong><small>Game Terminal Turnbase</small></span>
          <time className="labs-item-date text-white/45 font-mono text-[9px] whitespace-nowrap max-tablet:text-[8px] max-phone:col-start-2 max-phone:row-start-2">Belum tercatat</time>
          <span className="labs-item-arrow justify-self-end text-accent font-mono font-medium text-[11px] max-phone:col-start-3 max-phone:row-start-1">↗</span>
        </button>
      </aside>
      <article className="labs-detail w-full justify-self-end overflow-hidden border border-accent rounded-2xl bg-[#111115] shadow-[0_22px_58px_#0004] max-desktop:justify-self-stretch">
        <div className="labs-thumbnail w-full aspect-[2/1] bg-[#080b09] overflow-hidden [&_img]:block [&_img]:size-full [&_img]:object-cover">
          <img src="img/rpg.png" alt="Thumbnail game RPG The Last CMD: Repeat" />
        </div>
        <div className="labs-detail-copy p-[18px] max-tablet:p-4 [&_h3]:mb-2 [&_h3]:text-[clamp(23px,3vw,34px)] [&_h3]:tracking-[-.04em] [&_p]:max-w-[520px] [&_p]:text-white/68 [&_p]:text-[14px] [&_p]:leading-none max-tablet:[&_p]:text-[13px] max-tablet:[&_p]:leading-[1.5]">
          <div className="labs-detail-meta flex justify-between gap-2.5 text-white/50 font-mono text-[10px] tracking-[1px] max-desktop:flex-wrap"><span>Playground</span><time>2023</time></div>
          <h3 className="font-display font-bold">The Last CMD: Repeat</h3>
          <p>RPG console berbasis Terminal: battle, inventory, equipment, dan level-up</p>
          <div className="labs-actions flex items-center justify-end gap-2.5 mt-2.5">
            <a className="labs-source inline-flex items-center justify-center gap-2.5 min-h-[42px] py-2.5 px-4 border border-white/12 rounded-lg text-light font-display font-semibold text-[12px] hover:border-accent" href="https://github.com/Raflirr70/GameInCpp" target="_blank" rel="noopener noreferrer">Source <span>↗</span></a>
            <Game />
          </div>
        </div>
      </article>
    </div>
  </div>
</section>
  )
}

export function Contact() {
  return (
<section id="outro" className={section + ' bg-linear-to-b from-soft to-dark pt-14 h-auto overflow-visible flex flex-col justify-center max-tablet:pt-[78px] max-tablet:pb-9'}>
  <div className="wrap max-w-[1400px] mx-auto px-12 max-desktop:px-6">
    <Heading title="LET'S COLLABORATE" label="// Let's Build Something" />

    <div className="outro-grid grid grid-cols-[1.15fr_1fr] gap-[72px] items-center max-desktop:grid-cols-1 max-desktop:gap-14 max-tablet:gap-[34px]">
      <div className={reveal}>
        <div className="skill-list grid grid-cols-2 gap-3 max-tablet:gap-2 max-phone:grid-cols-1">
          {['Backend / API', 'Frontend', 'System Analyst', 'Mobile'].map(skill => (
            <div key={skill} className="skill-item flex items-center gap-2.5 border border-white/12 rounded-xl py-3.5 px-[18px] font-display text-[15px] font-semibold tracking-[.3px] transition-colors duration-300 hover:border-accent/45 before:size-2 before:rounded-full before:bg-accent before:shrink-0 max-tablet:py-[11px] max-tablet:px-3 max-tablet:text-[12px]">{skill}</div>
          ))}
        </div>
        <div className="tech-list flex flex-wrap gap-2 mt-7 max-tablet:content-start max-tablet:justify-between max-tablet:max-h-[124px] max-tablet:mt-[18px] max-tablet:overflow-y-auto max-tablet:overflow-x-hidden max-tablet:pt-0.5 max-tablet:pl-0.5 max-tablet:pr-2 max-tablet:pb-2 max-tablet:[scrollbar-width:thin] max-tablet:[scrollbar-color:var(--color-accent)_transparent] max-tablet:[&::-webkit-scrollbar]:w-1 max-tablet:[&::-webkit-scrollbar-thumb]:bg-accent max-tablet:[&::-webkit-scrollbar-thumb]:rounded-full">
          {technologies.map(tech => <span key={tech} className="font-display text-[12px] tracking-[.5px] py-2 px-3.5 border border-white/12 rounded-full text-white/55 transition-colors duration-300 hover:border-accent hover:text-accent max-tablet:inline-flex max-tablet:flex-none max-tablet:items-center max-tablet:whitespace-nowrap">{tech}</span>)}
        </div>
      </div>

      <div className={`${reveal} cta-box border border-white/12 rounded-3xl py-5 px-6 bg-[radial-gradient(120%_100%_at_100%_0%,rgba(200,255,46,.08),transparent_60%),rgba(255,255,255,.02)] backdrop-blur-[8px] flex flex-col hover:border-accent/40 hover:-translate-y-1 max-desktop:py-8 max-desktop:px-7 max-tablet:py-6 max-tablet:px-5 max-tablet:rounded-2xl [&_h3]:text-[clamp(24px,2.4vw,34px)] [&_h3]:font-bold [&_h3]:leading-[1.15] [&_h3]:mb-4 max-tablet:[&_h3]:text-[25px] [&_p]:text-white/55 [&_p]:font-light [&_p]:leading-[1.7] [&_p]:mb-[30px] [&_p]:text-[14px] max-tablet:[&_p]:hidden`}>
        <span className="ca-label text-[12px] tracking-[4px] uppercase text-accent mb-4 font-mono max-tablet:text-[10px] max-tablet:tracking-[2px]">// Open To Work & Collab</span>
        <h3>Punya project menarik? Mari kita wujudkan bersama.</h3>
        <p>Saya senang mengeksplorasi hal baru, bertukar ide, dan berkolaborasi. Baik untuk pekerjaan, proyek freelance, maupun open-source, saya selalu terbuka untuk memulai percakapan.</p>
        <a className="cta-btn self-start bg-accent text-ink font-display font-bold text-[15px] tracking-[1px] py-4 px-8 rounded-full uppercase transition-all duration-[400ms] hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(200,255,46,.45)]" href="mailto:rafli.radiansyah@gmail.com">Let's Talk →</a>
        <a className="cta-mail mt-6 flex items-center gap-3 text-[14px] tracking-[.5px] opacity-85 transition-opacity duration-300 hover:opacity-100 [&_svg]:size-4 [&_svg]:text-accent" href="mailto:rafli.radiansyah@gmail.com">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.24-8 5-8-5V6l8 5 8-5v2.24z"/></svg>
          rafliradiansyah70@gmail.com
        </a>
        <SocialLinks contact={true} />
      </div>
    </div>
  </div>
</section>
  )
}
