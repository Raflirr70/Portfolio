import { useState } from 'react'
import { articles } from './data'
import { Heading, section, wrap } from './shared'

const categories = { all: 'Semua', linux: 'Linux', homelab: 'Homelab', career: 'Karier', ai: 'AI', developer: 'Developer' }
const count = n => String(n).padStart(2, '0')
const slug = title => title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const caption = 'block mb-2.5 text-ink/55 font-mono font-bold text-[10px] tracking-[1.5px]'

function Article({ article }) {
  const [, number, title, summary] = article
  return <article className="blog-card">
    <a href={`/${slug(title)}`} className="block w-full text-left py-4 px-1 border-b border-slate-200 transition-[padding,background-color,border-color] duration-200 hover:pl-3 hover:bg-slate-50 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
      <span className="font-mono font-bold text-[9px] tracking-[1.4px] text-slate-700">{number}</span>
      <h3 className="max-w-[760px] mt-1.5 mb-[3px] font-display font-bold text-[clamp(15px,1.5vw,18px)] leading-[1.18] tracking-[-.02em]">{title}</h3>
      <p className="max-w-[760px] text-slate-600 text-[13px] leading-[1.5]">{summary}</p>
    </a>
  </article>
}

export default function Blog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const matches = ([tags]) => category === 'all' || tags.split(' ').includes(category)
  const results = articles.filter(article => matches(article) && article.slice(1).join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <section id="blog" className={`${section} blog-slide flex h-screen min-h-0 overflow-hidden pt-10 pb-8 bg-[#f5f7fa] text-slate-900 max-desktop:pt-20 max-desktop:pb-5 max-tablet:pt-[58px]`}>
    <div className={`${wrap} flex w-full h-full min-h-0 flex-col justify-center max-tablet:px-4`}>
      <Heading blog title="BLOG" label="// Notes, Builds, and Ideas" />
      <div className="blog-layout grid grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-[clamp(24px,4vw,56px)] flex-1 min-h-0 max-wide:grid-cols-1 max-wide:grid-rows-[auto_minmax(0,1fr)] max-wide:gap-3.5">
        <aside aria-label="Pencarian dan kategori blog" className="blog-sidebar sticky top-[30px] p-5 border border-slate-200 rounded-[14px] bg-white shadow-sm max-wide:static max-wide:p-3 max-tablet:p-2.5">
          <label htmlFor="blog-search" className={caption}>CARI ARTIKEL</label>
          <input id="blog-search" type="search" placeholder="Cari topik..." autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} className="w-full h-[42px] px-3 border border-ink/16 rounded-[7px] bg-white text-[13px] outline-none focus:border-ink focus:ring-3 focus:ring-ink/15" />
          <h3 className={`${caption} mt-[26px] max-wide:mt-3.5 max-tablet:hidden`}>KATEGORI</h3>
          <div className="grid gap-1 max-wide:grid-cols-3 max-wide:gap-0.5 max-tablet:hidden">
            {Object.entries(categories).map(([key, name]) => <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)} className="flex justify-between items-center py-[9px] px-2.5 rounded-md text-ink/68 text-left font-display font-medium text-[12px] cursor-pointer hover:bg-slate-100 hover:text-ink aria-pressed:bg-slate-200 aria-pressed:text-ink aria-pressed:shadow-[inset_3px_0_var(--color-ink)] max-wide:py-[7px] max-wide:px-1.5 max-wide:text-[10px]">
              {name}<span className="text-slate-600 font-mono text-[10px]">{count(articles.filter(([tags]) => key === 'all' || tags.split(' ').includes(key)).length)}</span>
            </button>)}
          </div>
        </aside>
        <div className="blog-results min-h-0 max-h-[min(580px,calc(100vh-250px))] overflow-y-auto pr-3 [scrollbar-gutter:stable] [scrollbar-width:thin] [scrollbar-color:var(--color-ink)_transparent] [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-thumb]:bg-ink [&::-webkit-scrollbar-thumb]:rounded-full max-desktop:h-full max-tablet:pr-1.5">
          <div className="sticky top-0 z-[2] flex justify-between pt-2 px-0.5 pb-3 border-b border-slate-200 bg-[#f5f7fa] text-slate-600 font-mono font-bold text-[10px] tracking-[1.5px]"><span>ARTIKEL</span><span aria-live="polite">{count(results.length)} tulisan</span></div>
          {results.map(article => <Article key={article[1]} article={article} />)}
          {!results.length && <p className="py-7 px-1 text-ink/60 text-[14px]">Artikel tidak ditemukan.</p>}
        </div>
      </div>
    </div>
  </section>
}
