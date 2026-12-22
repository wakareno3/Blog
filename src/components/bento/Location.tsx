'use client'

import { MapPinIcon } from 'lucide-react'

// Visited cities (from Lin's Amap footprint). x/y = % position on
// /images/china-sat.jpg which spans lon 72-138E, lat 16-54N.
export const VISITED = [
  { name: '承德', x: 69.6, y: 34.3 },
  { name: '张家口', x: 65.0, y: 34.7 },
  { name: '石家庄', x: 64.4, y: 42.0 },
  { name: '太原', x: 61.7, y: 42.4 },
  { name: '呼和浩特', x: 60.2, y: 34.6 },
  { name: '鄂尔多斯', x: 57.2, y: 37.9 },
  { name: '大连', x: 75.2, y: 39.7 },
  { name: '青岛', x: 73.3, y: 47.2 },
  { name: '泰安', x: 68.3, y: 46.8 },
  { name: '襄阳', x: 60.8, y: 57.9 },
  { name: '宣城', x: 70.8, y: 60.7 },
  { name: '无锡', x: 73.2, y: 59.2 },
  { name: '南昌', x: 66.5, y: 66.6 },
  { name: '赣州', x: 65.0, y: 74.1 },
  { name: '重庆', x: 52.3, y: 64.3 },
]
export const CURRENT = { name: '北京', x: 67.3, y: 37.1 }

const Location = () => (
  <a
    href='/travel'
    className='group relative block h-full w-full overflow-hidden rounded-3xl'
    aria-label='旅行日志'
  >
    <img
      src='/images/china-sat.jpg'
      alt='中国卫星影像图'
      className='absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
    />
    <div className='absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25' />
    {VISITED.map((c) => (
      <span
        key={c.name}
        title={c.name}
        className='absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_6px_2px_rgba(34,211,238,0.8)]'
        style={{ left: `${c.x}%`, top: `${c.y}%` }}
      />
    ))}
    <span
      title='北京（现在）'
      className='absolute size-3 -translate-x-1/2 -translate-y-1/2'
      style={{ left: `${CURRENT.x}%`, top: `${CURRENT.y}%` }}
    >
      <span className='absolute inset-0 animate-ping rounded-full bg-red-500/70' />
      <span className='absolute inset-0 rounded-full border-2 border-white bg-red-500' />
    </span>
    <div className='absolute top-0 left-0 flex items-center gap-2 p-4 text-white lg:p-6'>
      <MapPinIcon className='size-[18px]' />
      <h2 className='text-sm font-light'>China, Beijing</h2>
    </div>
    <div className='absolute bottom-0 left-0 flex w-full items-end justify-between p-4 text-white lg:p-6'>
      <div>
        <p className='text-lg font-bold'>旅行日志</p>
        <p className='text-xs text-white/80'>去过 {VISITED.length + 1} 个城市 · 点开看</p>
      </div>
      <span className='rounded-full border border-white/40 px-3 py-1 text-xs backdrop-blur transition group-hover:bg-white/20'>
        打开 →
      </span>
    </div>
  </a>
)

export default Location
