import { useEffect, useRef, useState } from 'react'

const kinds = {
  education: 'Pendidikan',
  certificate: 'Sertifikat',
  work: 'Pengalaman kerja'
}
const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const input = 'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-800 focus:ring-3 focus:ring-slate-900/10'
const label = 'block text-sm font-semibold text-slate-800'
const empty = kind => ({ kind, name: '', title: '', description: '', organizer: '', photo: '', month: '', year: '', startMonth: '', startYear: '', endMonth: '', endYear: '', ongoing: false })
const seed = {
  education: [{ ...empty('education'), id: 'seed-education', name: 'S1 Teknik Informatika', description: 'Universitas Suryakancana', startYear: '2022', endYear: '2026' }],
  certificate: ['Web Development', 'Docker & Kubernetes', 'Junior Backend'].map((title, index) => ({ ...empty('certificate'), id: `seed-certificate-${index}`, title, organizer: 'bisa.ai', photo: 'img/cert-template.png' })),
  work: [{ ...empty('work'), id: 'seed-work', title: 'Asisten Laboratorium Komputer', description: 'AslabTIF' }]
}
const dateValue = (month, year) => Number(year) * 12 + Number(month)
const formatDate = (month, year) => month && year ? `${months[Number(month) - 1]} ${year}` : year || 'Tanggal belum lengkap'

export default function ExperiencesManager({ kind }) {
  const [items, setItems] = useState(seed)
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState(empty('education'))
  const [photoFile, setPhotoFile] = useState(null)
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')
  const dialog = useRef(null)
  const photoInput = useRef(null)
  const records = items[kind].filter(item => JSON.stringify(item).toLowerCase().includes(query.trim().toLowerCase()))
  const preview = photoFile ? URL.createObjectURL(photoFile) : draft.photo

  useEffect(() => setQuery(''), [kind])

  function reset() {
    setDraft(empty(kind))
    setPhotoFile(null)
    if (photoInput.current) photoInput.current.value = ''
    setEditing(null)
    setError('')
  }

  function openForm(item) {
    setDraft(item ? { ...item } : empty(kind))
    setPhotoFile(null)
    setEditing(item?.id ?? null)
    setError('')
    dialog.current.showModal()
  }

  function save(event) {
    event.preventDefault()
    const title = kind === 'education' ? draft.name : draft.title
    if (kind !== 'certificate' && (!title.trim() || !draft.description.trim() || draft.description.length > 500 || !draft.startMonth || !draft.startYear)) return
    if (kind === 'certificate' && (!draft.title.trim() || !draft.organizer.trim() || (!draft.photo && !photoFile) || !draft.month || !draft.year)) return
    if (kind !== 'certificate' && !draft.ongoing) {
      if (!draft.endMonth || !draft.endYear) return
      if (dateValue(draft.endMonth, draft.endYear) < dateValue(draft.startMonth, draft.startYear)) {
        setError('Tanggal selesai tidak boleh sebelum tanggal mulai.')
        return
      }
    }
    const record = { ...draft, id: editing ?? crypto.randomUUID(), photo: photoFile ? URL.createObjectURL(photoFile) : draft.photo }
    setItems(current => ({ ...current, [kind]: editing ? current[kind].map(item => item.id === editing ? record : item) : [record, ...current[kind]] }))
    dialog.current.close()
    reset()
  }

  function remove(item) {
    const title = item.name || item.title
    if (!window.confirm(`Hapus “${title}” dari sesi ini?`)) return
    setItems(current => ({ ...current, [kind]: current[kind].filter(record => record.id !== item.id) }))
  }

  return <section aria-label="Kelola experiences" className="min-w-0">
    {kind === 'certificate' && <p role="note" className="mb-4 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600">Foto mengikuti homepage: template referensi, bukan foto sertifikat asli.</p>}
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <label className="relative block w-full max-w-sm"><span className="sr-only">Cari {kinds[kind].toLowerCase()}</span><input type="search" aria-label={`Cari ${kinds[kind].toLowerCase()}`} value={query} onChange={event => setQuery(event.target.value)} placeholder={`Cari ${kinds[kind].toLowerCase()}...`} className={`${input} mt-0`} /></label>
      <button type="button" onClick={() => openForm()} className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-700 sm:w-auto">+ Tambah {kinds[kind]}</button>
    </div>
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><tr><th className="w-14 px-4 py-3">No.</th><th className="px-4 py-3">{kind === 'education' ? 'Nama' : 'Judul'}</th><th className="px-4 py-3">Deskripsi / penyelenggara</th><th className="px-4 py-3">Periode</th>{kind === 'certificate' && <th className="px-4 py-3">Foto</th>}<th className="px-4 py-3 text-right">Aksi</th></tr></thead>
        <tbody className="divide-y divide-slate-200">{records.map((item, index) => <tr key={item.id} className="hover:bg-slate-50">
          <td className="px-4 py-3 font-mono text-xs text-slate-500">{String(index + 1).padStart(2, '0')}</td>
          <td className="px-4 py-3 font-semibold">{item.name || item.title}</td>
          <td className="max-w-64 px-4 py-3 text-xs text-slate-600">{kind === 'certificate' ? item.organizer : <span className="line-clamp-2">{item.description}</span>}</td>
          <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-600">{kind === 'certificate' ? formatDate(item.month, item.year) : `${formatDate(item.startMonth, item.startYear)} — ${item.ongoing ? 'Sekarang' : formatDate(item.endMonth, item.endYear)}`}</td>
          {kind === 'certificate' && <td className="px-4 py-3">{item.photo ? <img src={item.photo} alt={`Sertifikat ${item.title}`} className="h-12 w-16 rounded border border-slate-200 object-cover" /> : <span className="text-xs text-slate-500">Foto belum diunggah</span>}</td>}
          <td className="px-4 py-3"><div className="flex justify-end gap-2"><button type="button" onClick={() => openForm(item)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold hover:border-slate-800">Edit</button><button type="button" onClick={() => remove(item)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:border-red-700">Hapus</button></div></td>
        </tr>)}{records.length === 0 && <tr><td colSpan={kind === 'certificate' ? 6 : 5} className="px-4 py-12 text-center text-sm text-slate-500">{query ? 'Data tidak ditemukan.' : `Belum ada ${kinds[kind].toLowerCase()}.`}</td></tr>}</tbody>
      </table>
    </div>

    <dialog ref={dialog} aria-labelledby="experience-form-title" onClose={reset} onClick={event => { if (event.target === dialog.current) dialog.current.close() }} className="fixed m-auto max-h-[min(92vh,900px)] w-[min(640px,calc(100vw-28px))] max-w-none overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-950/50">
      <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4 sm:px-6"><div><h2 id="experience-form-title" className="font-display text-xl font-bold">{editing ? 'Edit' : 'Tambah'} {kinds[kind].toLowerCase()}</h2><p className="mt-1 text-xs text-slate-500">Perubahan hanya tersimpan selama tab terbuka.</p></div><button type="button" aria-label="Tutup form" onClick={() => dialog.current.close()} className="grid size-8 place-items-center rounded-full text-xl text-slate-500 hover:bg-slate-100">×</button></div>
      <form onSubmit={save} className="space-y-4 p-5 sm:p-6">
        {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        {kind === 'education' && <label className={label}>Nama pendidikan<input className={input} required maxLength={120} value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} /></label>}
        {kind === 'certificate' && <><label className={label}>Penyelenggara<input className={input} required maxLength={120} value={draft.organizer} onChange={event => setDraft({ ...draft, organizer: event.target.value })} /></label><label className={label}>Judul sertifikat<input className={input} required maxLength={160} value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} /></label></>}
        {kind === 'work' && <label className={label}>Judul pekerjaan<input className={input} required maxLength={120} value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} /></label>}
        {kind !== 'certificate' && <label className={label}>Deskripsi<textarea className={`${input} min-h-24 resize-y`} required maxLength={500} value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} /><span className="mt-1 block text-right text-[11px] font-normal text-slate-500">{draft.description.length}/500</span></label>}
        {kind === 'certificate' && <label className={label}>Foto sertifikat<input ref={photoInput} className={`${input} file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-2 file:py-1 file:text-xs`} type="file" accept="image/png,image/jpeg,image/webp" required={!draft.photo} onChange={event => {
          const file = event.target.files?.[0]
          if (!file) return
          if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
            event.target.value = ''
            setPhotoFile(null)
            setError('Foto harus PNG, JPG, atau WebP dan maksimal 5 MB.')
            return
          }
          setError('')
          setPhotoFile(file)
        }} />{preview && <img src={preview} alt="Preview sertifikat" className="mt-2 h-20 w-28 rounded border border-slate-200 object-cover" />}</label>}
        {kind === 'certificate' ? <div className="grid grid-cols-2 gap-3"><label className={label}>Bulan<select required className={input} value={draft.month} onChange={event => setDraft({ ...draft, month: event.target.value })}><option value="">Pilih bulan</option>{months.map((month, index) => <option key={month} value={index + 1}>{month}</option>)}</select></label><label className={label}>Tahun<input required className={input} type="number" min="1900" max="2100" value={draft.year} onChange={event => setDraft({ ...draft, year: event.target.value })} placeholder="2026" /></label></div> : <>
          <fieldset><legend className={label}>Mulai</legend><div className="grid grid-cols-2 gap-3"><label className="text-xs font-medium text-slate-600">Bulan<select required className={input} value={draft.startMonth} onChange={event => setDraft({ ...draft, startMonth: event.target.value })}><option value="">Pilih bulan</option>{months.map((month, index) => <option key={month} value={index + 1}>{month}</option>)}</select></label><label className="text-xs font-medium text-slate-600">Tahun<input required className={input} type="number" min="1900" max="2100" value={draft.startYear} onChange={event => setDraft({ ...draft, startYear: event.target.value })} placeholder="2022" /></label></div></fieldset>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700"><input type="checkbox" checked={draft.ongoing} onChange={event => setDraft({ ...draft, ongoing: event.target.checked, endMonth: '', endYear: '' })} />Masih berlangsung</label>
          {!draft.ongoing && <fieldset><legend className={label}>Selesai</legend><div className="grid grid-cols-2 gap-3"><label className="text-xs font-medium text-slate-600">Bulan<select required className={input} value={draft.endMonth} onChange={event => setDraft({ ...draft, endMonth: event.target.value })}><option value="">Pilih bulan</option>{months.map((month, index) => <option key={month} value={index + 1}>{month}</option>)}</select></label><label className="text-xs font-medium text-slate-600">Tahun<input required className={input} type="number" min="1900" max="2100" value={draft.endYear} onChange={event => setDraft({ ...draft, endYear: event.target.value })} placeholder="2026" /></label></div></fieldset>}
        </>}
        <div className="flex justify-end gap-2 border-t border-slate-200 pt-4"><button type="button" onClick={() => dialog.current.close()} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Batal</button><button type="submit" className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-700">Simpan</button></div>
      </form>
    </dialog>
  </section>
}
