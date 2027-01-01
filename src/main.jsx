import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './theme.css'
import { Home, Labs, Contact } from './Sections'
import Portfolio from './Portfolio'
import Experiences from './Experiences'
import Blog from './Blog'

const slides = [
  ['profile', 'Home', Home], ['portfolio', 'Work', Portfolio], ['story', 'Experiences', Experiences],
  ['thelab-playground', 'The Labs', Labs], ['blog', 'Blog', Blog], ['outro', 'Contact', Contact]
]

function Navigation() {
  const [current, setCurrent] = useState('profile')
  const progress = useRef(null)
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - innerHeight
      progress.current.style.width = `${height > 0 ? scrollY / height * 100 : 0}%`
    }
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setCurrent(visible.target.id)
    }, { rootMargin: '-35% 0px -55% 0px' })
    slides.forEach(([id]) => observer.observe(document.getElementById(id)))
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])
  return <>
    <div id="progress" ref={progress} className="fixed top-0 left-0 h-[3px] bg-accent z-[999] transition-[width] duration-100 linear" />
    <nav className="fixed inset-x-0 top-0 z-[900] flex justify-between items-center py-6 px-12 mix-blend-difference text-white max-desktop:py-[18px] max-desktop:px-6 max-tablet:gap-3 max-tablet:py-3 max-tablet:px-3.5 max-tablet:mix-blend-normal max-tablet:bg-ink/82 max-tablet:backdrop-blur-[10px]">
      <div className="logo font-display font-bold text-[18px] tracking-[1px] max-tablet:flex-none max-tablet:text-[14px]">Portfolio<b className="text-accent">.</b></div>
      <ul className="flex gap-[38px] max-desktop:hidden max-tablet:flex max-tablet:flex-1 max-tablet:max-w-[calc(100vw-112px)] max-tablet:gap-[15px] max-tablet:overflow-x-auto max-tablet:[scrollbar-width:none] max-tablet:[&::-webkit-scrollbar]:hidden">
        {slides.map(([id, label]) => <li key={id}><a href={`#${id}`} aria-current={current === id ? 'location' : undefined} className="relative text-[13px] tracking-[2px] uppercase opacity-70 font-medium transition-colors duration-300 hover:opacity-100 aria-[current=location]:text-accent aria-[current=location]:opacity-100 after:absolute after:inset-x-0 after:-bottom-2 after:h-0.5 after:bg-accent after:scale-x-0 after:origin-left after:transition-transform after:duration-[250ms] aria-[current=location]:after:scale-x-100 max-tablet:text-[9px] max-tablet:tracking-[1px] max-tablet:whitespace-nowrap">{label}</a></li>)}
      </ul>
    </nav>
  </>
}

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      }
    }, { threshold: .12 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return <><Navigation />{slides.map(([id, , Slide]) => <Slide key={id} />)}</>
}

createRoot(document.getElementById('root')).render(<App />)
