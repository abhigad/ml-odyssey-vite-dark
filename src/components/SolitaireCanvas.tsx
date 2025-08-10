import React, { useEffect, useRef, useState } from 'react'
import { mlConcepts } from '../data/mlConcepts'

type Props = { onCardClick: (id: string) => void }

export default function SolitaireCanvas({ onCardClick }: Props){
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [cards, setCards] = useState(mlConcepts.slice(0,5))
  const [clickedCardId, setClickedCardId] = useState<string | null>(null)

  useEffect(()=> {
    dealNewCardSet()
    const onResize = ()=> drawCards(cards)
    window.addEventListener('resize', onResize)
    return ()=> window.removeEventListener('resize', onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const drawCards = (cardsToDraw: any[]) => {
    const canvas = canvasRef.current
    if(!canvas) return
    const ctx = canvas.getContext('2d')
    if(!ctx) return
    const width = canvas.width = Math.min(1200, window.innerWidth - 80)
    const height = canvas.height = 420
    ctx.clearRect(0,0,width,height)
    const cardW = 160, cardH = 220, gap = 20, startX = 20
    cardsToDraw.forEach((card, index) => {
      const x = startX + index * (cardW + gap)
      const y = 40
      // background color: gray if clicked
      ctx.fillStyle = card.id === clickedCardId ? '#374151' : '#0f172a' // gray vs dark
      ctx.strokeStyle = '#9ca3af'
      ctx.lineWidth = 2
      roundRect(ctx, x, y, cardW, cardH, 12, true, true)
      // title
      ctx.fillStyle = '#e5e7eb'
      ctx.font = 'bold 14px system-ui, Arial'
      wrapText(ctx, card.title, x + 12, y + 30, cardW - 24, 18)
      // category badge
      ctx.fillStyle = '#111827'
      ctx.fillRect(x + 12, y + cardH - 42, 110, 28)
      ctx.fillStyle = '#f3f4f6'
      ctx.font = '12px system-ui, Arial'
      ctx.fillText(card.category, x + 18, y + cardH - 22)
    })
  }

  const handleCanvasClick = (e: React.MouseEvent) => {
    const canvas = canvasRef.current
    if(!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cardW = 160, cardH = 220, gap = 20, startX = 20
    cards.forEach((card, index) => {
      const cx = startX + index * (cardW + gap)
      const cy = 40
      if(x >= cx && x <= cx + cardW && y >= cy && y <= cy + cardH){
        setClickedCardId(card.id)
        onCardClick(card.id)
        // redraw to show color change
        setTimeout(()=> drawCards(cards), 10)
      }
    })
  }

  const dealNewCardSet = () => {
    const shuffled = shuffleConcepts([...mlConcepts]).slice(0,5)
    setCards(shuffled)
    setClickedCardId(null)
    setTimeout(()=> drawCards(shuffled),50)
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">ML Solitaire</h2>
      <canvas ref={canvasRef} className="w-full border" onClick={handleCanvasClick}></canvas>
      <div className="mt-4 flex gap-3">
        <button onClick={dealNewCardSet} className="px-4 py-2 bg-indigo-600 rounded text-white">Draw New Card</button>
      </div>
    </div>
  )
}

function shuffleConcepts<T>(concepts: T[]): T[] {
  return concepts.sort(()=> Math.random() - 0.5)
}

function roundRect(ctx:any, x:number, y:number, w:number, h:number, r:number, fill:boolean, stroke:boolean){
  if(typeof r === 'undefined') r = 5
  ctx.beginPath()
  ctx.moveTo(x+r, y)
  ctx.arcTo(x+w, y,   x+w, y+h, r)
  ctx.arcTo(x+w, y+h, x,   y+h, r)
  ctx.arcTo(x,   y+h, x,   y,   r)
  ctx.arcTo(x,   y,   x+w, y,   r)
  ctx.closePath()
  if(fill) ctx.fill()
  if(stroke) ctx.stroke()
}

function wrapText(ctx:any, text:string, x:number, y:number, maxWidth:number, lineHeight:number){
  const words = text.split(' ')
  let line = ''
  for(let n=0;n<words.length;n++){
    const testLine = line + words[n] + ' '
    const metrics = ctx.measureText(testLine)
    const testWidth = metrics.width
    if(testWidth > maxWidth && n > 0){
      ctx.fillText(line, x, y)
      line = words[n] + ' '
      y += lineHeight
    } else {
      line = testLine
    }
  }
  ctx.fillText(line, x, y)
}
