import { useRef, useState } from 'react'
import { Heading, section, wrap, reveal } from './shared'

const tabs = [['education', 'Pendidikan'], ['certifications', 'Sertifikasi'], ['work', 'Pengalaman Kerja']]
const certificates = ['Web Development', 'Docker & Kubernetes', 'Junior Backend']
const entries = {
  education: [
    ['PENDIDIKAN', 'S1 Teknik Informatika', 'Universitas Suryakancana', '2022 — 2026'],
    ['PENDIDIKAN TAMBAHAN', 'Tambahkan pendidikan', 'Ganti placeholder ini dengan riwayat pendidikan lainnya.', 'Tahun']
  ],
  work: [
    ['PENGALAMAN KERJA', 'Asisten Laboratorium Komputer', 'AslabTIF', '3 TAHUN'],
    ...['02', '03', '04', '05'].map(n => [`PENGALAMAN ${n}`, 'Tambahkan pengalaman kerja', 'Ganti placeholder ini dengan jabatan dan organisasi.', 'Periode'])
  ]
}
const type = 'experience-type block font-mono text-[11px] tracking-[2px] opacity-65'

function Entries({ category }) {
  return <div className="w-full">
    {entries[category].map(([label, title, description, date], index) => <article key={label} className={`experience-entry relative flex items-center justify-between gap-6 py-[18px] pl-[38px] transition-all duration-200 hover:pl-11 hover:bg-ink/[.045] hover:translate-x-[3px] max-desktop:items-start max-desktop:flex-col max-desktop:gap-3 ${index ? 'border-t border-ink/14 opacity-[.58]' : ''}`}>
      <span className="absolute top-[22px] left-0 font-mono font-medium text-[11px] tracking-[.5px] text-ink/60">0{index + 1}</span>
      <div><span className={`${type} mb-3`}>{label}</span><h4 className="font-bold">{title}</h4><p className="font-light opacity-80 leading-[1.7]">{description}</p></div>
      <strong className="font-display text-[15px] whitespace-nowrap">{date}</strong>
    </article>)}
  </div>
}

function Certifications() {
  const dialog = useRef(null)
  const [title, setTitle] = useState('')
  return <>
    <span className={`${type} mb-[22px]`}>SERTIFIKASI</span>
    <ul className="min-w-[min(440px,75vw)] max-desktop:min-w-0 max-desktop:w-full">
      {certificates.map((name, index) => <li key={name} className="relative flex items-center justify-between gap-3.5 py-[13px] pl-[34px] border-t border-ink/14 text-[18px] transition-all duration-200 hover:pl-10 hover:bg-ink/[.045] hover:translate-x-[3px] max-tablet:items-start max-tablet:flex-col max-tablet:gap-1.5 max-tablet:pr-1 max-tablet:text-[15px]">
        <span className="absolute left-0 top-4 font-mono font-medium text-[11px] text-ink/60">0{index + 1}</span>
        <button className="cert-open text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:rounded" type="button" onClick={() => { setTitle(name); dialog.current.showModal() }}>
          <span className="flex min-w-0 flex-col gap-1"><span className="text-[11px] leading-[1.2] tracking-[.7px] text-ink/60">bisa.ai</span><strong className="text-[16px] leading-[1.3] font-semibold">{name}</strong></span>
        </button>
        <time className="shrink-0 font-mono font-medium text-[11px] text-ink/60 whitespace-nowrap max-tablet:self-end">Bulan Tahun</time>
      </li>)}
    </ul>
    <dialog ref={dialog} id="cert-dialog" aria-labelledby="cert-dialog-title" onClick={event => { if (event.target === dialog.current) dialog.current.close() }} className="fixed w-[min(760px,calc(100vw-32px))] h-[min(86vh,760px)] max-h-[calc(100dvh-32px)] max-w-none overflow-hidden m-auto p-[30px] border border-white/15 rounded-[18px] bg-dark text-light shadow-[0_24px_80px_rgba(0,0,0,.5)] open:flex flex-col backdrop:bg-[#0a0a0cc7] backdrop:backdrop-blur-[6px]">
      <button type="button" aria-label="Tutup popup" onClick={() => dialog.current.close()} className="absolute top-[18px] right-[18px] size-[38px] border border-white/12 rounded-full text-[24px] cursor-pointer hover:bg-accent hover:text-ink focus-visible:bg-accent focus-visible:text-ink">×</button>
      <span className={`${type} mr-[46px] mb-2.5 text-accent`}>TEMPLATE SERTIFIKAT · BISA AI</span>
      <h3 id="cert-dialog-title" className="font-display font-bold mr-[46px] mb-2 text-[clamp(22px,3vw,34px)]">{title}</h3>
      <p className="mb-[18px] text-[12px] opacity-65">Template referensi sertifikat Bahasa Pemrograman Go; bukan sertifikat asli untuk program ini.</p>
      <img src="img/cert-template.png" alt="Template gambar dari BISA AI Bahasan Pemrograman Go" className="block flex-1 min-h-0 w-full h-auto object-contain rounded-lg bg-light" />
    </dialog>
  </>
}

export default function Experiences() {
  const [active, setActive] = useState(0)
  const tablist = useRef(null)
  function navigate(event) {
    const next = { ArrowRight: (active + 1) % tabs.length, ArrowLeft: (active + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tablist.current.children[next].focus()
  }
  return <section id="story" className={`${section} h-screen overflow-hidden bg-light text-ink py-[clamp(36px,7vh,72px)] max-desktop:py-8 max-tablet:h-auto max-tablet:overflow-visible max-tablet:pt-[78px] max-tablet:pb-9`}>
    <img className="experience-bg-portrait absolute right-[clamp(24px,6vw,90px)] bottom-0 h-[76vh] max-w-[32vw] object-contain object-bottom mix-blend-multiply opacity-90 pointer-events-none max-desktop:right-0 max-desktop:h-[58vh] max-desktop:max-w-[55vw] max-desktop:opacity-14 max-small:h-[48vh] max-small:max-w-[60vw] max-small:opacity-10" src="img/Rafli3.png" alt="" aria-hidden="true" />
    <div className={`${wrap} relative z-[1]`}>
      <Heading story title="EXPERIENCES" label="// Education, Certifications & Work" />
      <div className={`experience-tabs ${reveal} w-[min(820px,calc(100%-280px))] mt-[42px] max-desktop:w-full max-desktop:mt-7 max-tablet:mt-[22px]`}>
        <div ref={tablist} role="tablist" aria-label="Kategori experiences" onKeyDown={navigate} className="flex flex-wrap gap-2.5 mb-[18px] max-desktop:gap-2 max-tablet:gap-[7px]">
          {tabs.map(([id, label], i) => <button key={id} id={`tab-${id}`} role="tab" type="button" aria-selected={i === active} aria-controls={`panel-${id}`} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)} className="experience-tab rounded-full py-3 px-5 bg-ink/8 text-ink font-display font-medium text-[14px] cursor-pointer transition-colors duration-200 hover:outline-2 focus-visible:outline-2 outline-offset-[3px] aria-selected:bg-ink aria-selected:text-light max-desktop:py-2.5 max-desktop:px-3.5 max-desktop:text-[12px] max-tablet:py-[9px] max-tablet:px-3 max-tablet:text-[11px]">{label}</button>)}
        </div>
        {tabs.map(([id], i) => <div key={id} id={`panel-${id}`} role="tabpanel" aria-labelledby={`tab-${id}`} tabIndex={0} hidden={i !== active} className="experience-panel h-[48vh] min-h-[220px] max-h-[500px] p-[34px] border border-ink/16 rounded-2xl bg-white/42 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:var(--color-ink)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-ink [&::-webkit-scrollbar-thumb]:rounded-md max-desktop:h-[44vh] max-desktop:min-h-[180px] max-desktop:p-6 max-tablet:h-auto max-tablet:min-h-0 max-tablet:max-h-[min(520px,calc(100svh-290px))] max-tablet:p-[18px]">
          {id === 'certifications' ? <Certifications /> : <Entries category={id} />}
        </div>)}
      </div>
    </div>
  </section>
}
