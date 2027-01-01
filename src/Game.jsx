import { useEffect, useRef } from 'react'
import { mountGame } from './RPG'

export default function Game() {
  const popup = useRef(null)
  const terminal = useRef(null)
  useEffect(() => mountGame(terminal.current), [])
  function open() {
    popup.current.showModal()
    terminal.current.focus()
  }
  return <>
    <button id="rpg-launch" type="button" aria-label="Play game" title="Play game" onClick={open} className="grid place-items-center size-[42px] rounded-lg border border-accent bg-accent text-ink font-display font-semibold text-[14px] cursor-pointer hover:brightness-108">▶</button>
    <dialog ref={popup} id="rpg-game-popup" aria-labelledby="game-title" className="w-[min(760px,calc(100%-24px))] max-w-none max-h-[calc(100dvh-28px)] m-auto overflow-hidden text-[#172019] bg-[#f7f8f4] border border-white rounded-xl shadow-[0_18px_70px_#000b] backdrop:bg-[#050607c9] backdrop:backdrop-blur-[5px]">
      <div id="rpg-popup-head" className="flex items-center justify-between gap-3.5 min-h-16 py-[11px] px-[18px] bg-[linear-gradient(115deg,#fff_0%,#f2f5ee_58%,#e9f1e4_100%)] border-b border-[#cbd8c4] shadow-[0_3px_12px_#17201912] font-mono text-[14px] max-tablet:gap-[9px] max-tablet:p-2.5 max-tablet:text-[11px]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="grid place-items-center size-[34px] rounded-[9px] bg-[#162218] text-[#b6f18a] shadow-[0_3px_10px_#16221835] font-bold text-[13px]">&gt;_</span>
          <div><span className="block mb-0.5 text-[#687a62] text-[8px] font-bold tracking-[1.8px]">THELAB / CONSOLE RPG</span><h2 id="game-title" className="font-display font-bold text-[15px] tracking-[.2px]">The Last CMD: Repeat</h2></div>
        </div>
        <button type="button" aria-label="Tutup game" title="Tutup game" onClick={() => popup.current.close()} className="relative shrink-0 size-[15px] bg-[#ff5f57] border border-[#e0443e] rounded-full shadow-[inset_0_1px_1px_#ffffff80,0_1px_3px_#17201925] cursor-pointer hover:bg-[#ff4b43] hover:scale-108 after:content-['×'] after:absolute after:inset-x-0 after:-top-0.5 after:text-[#6d1b18] after:text-[12px] after:leading-[14px] after:opacity-0 hover:after:opacity-100" />
      </div>
      <div ref={terminal} id="rpg-game" tabIndex={0} aria-label="RPG console" className="max-w-[600px] my-3 mx-auto p-3 bg-[#080b09] text-[#c3f4a8] border border-[#456b48] rounded-[7px] outline-none overflow-hidden font-mono text-[12px] leading-[1.3] focus:border-[#a2e88b] max-tablet:p-2 max-tablet:text-[10px] max-[481px]:text-[8px] max-[361px]:text-[6px] [@media(max-height:600px)_and_(min-width:481px)]:text-[9px]">
        <pre className="whitespace-pre [font:inherit] [text-shadow:0_0_7px_#91ff7150] min-w-max" />
        <div className="mt-2 text-[#8ba18a] text-[10px]">Gunakan keyboard untuk memainkan game</div>
      </div>
    </dialog>
  </>
}
