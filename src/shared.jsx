export const section = 'relative snap-start snap-always min-h-screen'
export const wrap = 'wrap mx-auto max-w-[1400px] px-12 max-desktop:px-6'
export const reveal = 'reveal opacity-0 translate-y-[46px] transition-[opacity,translate] duration-[900ms] ease-[cubic-bezier(.2,.7,.3,1)] [&.in]:opacity-100 [&.in]:translate-y-0'

export function Heading({ title, label, labs, blog, story, portfolio }) {
  const size = labs ? 'text-[clamp(42px,7vw,92px)] tracking-[-.05em]' : blog ? 'text-[clamp(34px,5vw,64px)] tracking-[-.05em] max-tablet:text-[clamp(34px,10vw,48px)]' : 'text-[clamp(40px,5.5vw,84px)] max-tablet:text-[clamp(36px,11vw,56px)]'
  const spacing = labs ? 'mt-[30px] mb-5 max-desktop:mb-7' : blog ? 'mt-[30px] mb-7 max-desktop:mb-[18px] max-tablet:mb-3' : portfolio ? 'mb-5 max-tablet:mb-3' : 'mb-5'
  return <div className={`sec-head flex flex-none items-end justify-between max-desktop:flex-col max-desktop:items-start max-desktop:gap-3.5 ${spacing}`}>
    <div className={labs || blog ? '' : reveal}>
      {label && <span className={`label block mb-4 text-[12px] uppercase tracking-[4px] max-tablet:mb-2.5 max-tablet:text-[10px] max-tablet:tracking-[2px] ${story ? 'mt-[15px] text-ink' : blog ? 'text-ink' : 'text-accent'}`}>{label}</span>}
      <h2 className={`font-display font-bold leading-none ${size}`}>{title}{story ? <em className="not-italic border-b-4 border-ink">.</em> : <span className={blog ? 'text-ink' : 'text-accent'}>.</span>}</h2>
    </div>
  </div>
}
