import { useEffect, useRef, useState } from 'react'
import { projects } from './data'
import { Heading, section, wrap } from './shared'

const mobile = matchMedia('(max-width: 600px)')
const cards = [...projects, ...projects.slice(0, 4)]

function Project({ project, clone, active, compact, visible, onClick }) {
  const [url, year, image, alt, title, tags] = project
  const highlight = compact
    ? 'is-highlight z-[2] mr-4 scale-100 border-accent shadow-[0_0_0_1px_var(--color-accent),0_12px_28px_rgba(200,255,46,.12)] hover:-translate-y-0.5 focus-visible:-translate-y-0.5 max-tablet:mr-0 max-tablet:scale-100 max-tablet:border-white/12 max-tablet:shadow-none max-tablet:translate-y-0'
    : 'is-highlight z-[2] mr-[60px] scale-[1.06] border-accent shadow-[0_0_0_2px_var(--color-accent),0_18px_42px_rgba(200,255,46,.16)] hover:-translate-y-1 focus-visible:-translate-y-1 max-tablet:mr-0 max-tablet:scale-100 max-tablet:border-white/12 max-tablet:shadow-none max-tablet:translate-y-0'
  const dim = 'is-dim brightness-[.68] scale-[.96] hover:brightness-[.88] hover:-translate-y-[3px] focus-visible:brightness-[.88] focus-visible:-translate-y-[3px] max-tablet:brightness-100 max-tablet:scale-100 max-tablet:translate-y-0 max-tablet:hover:translate-y-0 max-tablet:focus-visible:brightness-100'
  return <a href={url} target="_blank" rel="noopener" onClick={onClick} aria-hidden={clone || !visible || undefined} tabIndex={clone || !visible ? -1 : undefined}
    className={`proj group relative flex flex-col shrink-0 grow-0 basis-[calc((100%-72px)/4)] max-large:basis-[calc((100%-52px)/3)] max-wide:basis-[calc((100%-32px)/2)] max-tablet:basis-auto max-tablet:w-full h-[350px] max-tablet:h-[320px] snap-start border border-white/12 rounded-2xl overflow-hidden bg-[#141419] text-white transition-[scale,translate,border-color,box-shadow,filter,opacity] duration-[350ms] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 [-webkit-tap-highlight-color:transparent] ${clone ? 'project-clone max-tablet:hidden' : ''} ${active ? highlight : dim} ${visible ? '' : 'invisible pointer-events-none'}`}>
    <span className="absolute top-3.5 right-3.5 z-[2] font-mono text-[11px] font-bold tracking-[1px] bg-accent text-ink py-[7px] px-3 rounded-full">{year}</span>
    <div className="ph relative flex-none aspect-video overflow-hidden border-b border-white/12 bg-[#25252b] after:absolute after:inset-x-0 after:top-[45%] after:bottom-0 after:bg-linear-to-b after:from-transparent after:to-ink/38 after:pointer-events-none">
      <img src={image} alt={alt} className="block size-full object-cover object-top grayscale-20 transition-[scale,filter] duration-[600ms] group-hover:scale-[1.045] group-hover:grayscale-0" />
    </div>
    <div className="flex flex-1 flex-col pt-4 px-[18px] pb-[18px]">
      <h3 className="font-display text-[clamp(18px,1.8vw,22px)] font-bold leading-[1.25] mb-3">{title}</h3>
      <div className="stack flex flex-wrap gap-[7px] mt-auto cursor-default">{tags.map(tag => <span key={tag} className="text-[10px] tracking-[1px] uppercase py-1.5 px-2.5 border border-white/12 rounded-full text-white/82">{tag}</span>)}</div>
    </div>
  </a>
}

export default function Portfolio() {
  const track = useRef(null)
  const [active, setActive] = useState(0)
  const [vertical, setVertical] = useState(mobile.matches)
  const [viewing, setViewing] = useState(false)
  const drag = useRef(null)
  const dragged = useRef(false)
  const moveFrame = useRef(0)
  const programmatic = useRef(false)
  const unlockTimer = useRef(0)

  function move(index) {
    const list = track.current
    setActive(index)
    programmatic.current = true
    clearTimeout(unlockTimer.current)
    cancelAnimationFrame(moveFrame.current)
    moveFrame.current = requestAnimationFrame(() => {
      const target = list.children[index]
      const inset = parseFloat(getComputedStyle(list).scrollPaddingLeft)
      const left = list.scrollLeft + target.getBoundingClientRect().left - list.getBoundingClientRect().left - inset
      list.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
      unlockTimer.current = setTimeout(() => {
        programmatic.current = false
        const start = list.scrollLeft + parseFloat(getComputedStyle(list).scrollPaddingLeft)
        const distance = el => Math.abs(el.offsetLeft - list.offsetLeft - start)
        setActive([...list.children].reduce((best, el, i) => distance(el) < distance(list.children[best]) ? i : best, 0))
      }, 500)
    })
  }

  useEffect(() => {
    const list = track.current
    const observer = new IntersectionObserver(([entry]) => setViewing(entry.isIntersecting), { threshold: .15 })
    observer.observe(list.closest('section'))
    function resize() {
      setVertical(mobile.matches)
      setActive(0)
      list.scrollLeft = 0
    }
    mobile.addEventListener('change', resize)
    return () => { observer.disconnect(); mobile.removeEventListener('change', resize); cancelAnimationFrame(moveFrame.current); clearTimeout(unlockTimer.current) }
  }, [])

  useEffect(() => {
    if (vertical) return
    const list = track.current
    let sync
    const scroll = () => {
      if (programmatic.current) return
      clearTimeout(sync)
      sync = setTimeout(() => {
        const start = list.scrollLeft + parseFloat(getComputedStyle(list).scrollPaddingLeft)
        const distance = el => Math.abs(el.offsetLeft - list.offsetLeft - start)
        setActive([...list.children].reduce((best, el, i) => distance(el) < distance(list.children[best]) ? i : best, 0))
      }, 120)
    }
    list.addEventListener('scroll', scroll)
    return () => { list.removeEventListener('scroll', scroll); clearTimeout(sync) }
  }, [vertical])

  useEffect(() => {
    if (vertical || !viewing) return
    const timer = setTimeout(() => {
      if (active >= projects.length) {
        track.current.scrollLeft = 0
        setActive(0)
      } else move(active + 1)
    }, active >= projects.length ? 650 : 10000)
    return () => clearTimeout(timer)
  }, [active, vertical, viewing])

  useEffect(() => {
    if (vertical) return
    const list = track.current
    const moveMouse = event => {
      if (!drag.current) return
      const delta = event.clientX - drag.current.x
      if (Math.abs(delta) > 5) dragged.current = true
      if (dragged.current) list.scrollLeft = drag.current.left - delta
    }
    const release = () => { drag.current = null }
    window.addEventListener('mousemove', moveMouse)
    window.addEventListener('mouseup', release)
    return () => { window.removeEventListener('mousemove', moveMouse); window.removeEventListener('mouseup', release) }
  }, [vertical])

  return <section id="portfolio" className={`${section} h-screen overflow-hidden bg-linear-to-b from-dark to-soft pt-14 pb-7 flex flex-col max-desktop:pt-[60px] max-desktop:pb-6 max-tablet:h-svh max-tablet:min-h-svh max-tablet:pt-[76px] max-tablet:pb-5`}>
    <div className={`${wrap} max-tablet:flex max-tablet:w-full max-tablet:h-full max-tablet:min-h-0 max-tablet:flex-col max-tablet:px-4`}>
      <Heading title="PORTFOLIO" label="// Selected Product" portfolio />
      <div id="hscroll" ref={track} onMouseDown={event => {
        if (vertical || event.button !== 0) return
        dragged.current = false
        drag.current = { x: event.clientX, left: track.current.scrollLeft }
      }} className="h-scroll w-full flex overflow-x-auto overflow-y-hidden overscroll-x-contain cursor-grab pt-3.5 px-6 pb-[26px] scroll-px-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-desktop:w-[calc(100%+48px)] max-desktop:-mx-6 max-desktop:pt-3 max-desktop:pb-6 max-desktop:scroll-px-6 max-tablet:w-full max-tablet:mx-0 max-tablet:pt-2 max-tablet:pr-2 max-tablet:pl-0 max-tablet:pb-4 max-tablet:h-full max-tablet:max-h-[calc(100svh-150px)] max-tablet:min-h-0 max-tablet:flex-1 max-tablet:flex-col max-tablet:gap-4 max-tablet:overflow-x-hidden max-tablet:overflow-y-auto max-tablet:snap-y max-tablet:snap-proximity max-tablet:[scrollbar-width:thin] max-tablet:[scrollbar-color:var(--color-accent)_transparent] max-tablet:[&::-webkit-scrollbar]:block max-tablet:[&::-webkit-scrollbar]:w-1 max-tablet:[&::-webkit-scrollbar-thumb]:bg-accent max-tablet:[&::-webkit-scrollbar-thumb]:rounded-full">
        {cards.map((project, index) => <Project key={index} project={project} clone={index >= projects.length} active={index === active} compact={active >= projects.length - 1} visible={vertical || (index >= active && index < active + 4)} onClick={event => {
          if (vertical) return
          if (dragged.current || index !== active) event.preventDefault()
          if (!dragged.current && index !== active) move(index)
          dragged.current = false
        }} />)}
      </div>
      <div id="portfolio-dots" role="group" aria-label="Pilih project" className="flex justify-center items-center gap-2 mt-2.5 mb-0.5 max-tablet:hidden">
        {projects.map((project, index) => <button key={project[0]} type="button" aria-label={`Tampilkan project ${index + 1}: ${project[4]}`} aria-current={index === active % projects.length || undefined} onClick={() => move(index)} className="size-2 rounded-full bg-white/30 cursor-pointer transition-all duration-[250ms] aria-current:w-6 aria-current:bg-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4" />)}
      </div>
    </div>
  </section>
}
