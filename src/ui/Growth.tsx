import { useState } from 'react'
import {
  GOODNIGHT_NOTES, ITEMS, KIND_NAME, itemAtLevel, nextTitleAfter, noteAtLevel, titleForLevel, unlockedNotes,
  type Item, type ItemKind,
} from '../game/catalog'
import type { Difficulty } from '../game/engine'
import { ACHS, CANDY, TASKS, levelBonusFor, levelFor, threshold, type Progress } from '../game/progress'
import type { Prefs } from '../storage'
import { fmtTime } from './format'
import { IconCheck, IconLock, Konpeito, Medal } from './icons'
import { ItemTile } from './characters'
import { NoteEmblem } from './outfits'
import { Sheet } from './Sheets'

export type GrowthTab = 'tasks' | 'ach' | 'stats' | 'dress' | 'notes'
const TABS: [GrowthTab, string][] = [
  ['tasks', '任务'], ['ach', '成就'], ['stats', '战绩'], ['dress', '装扮'], ['notes', '小签'],
]

export function LevelCard({ candy }: { candy: number }) {
  const lv = levelFor(candy)
  const from = threshold(lv), to = threshold(lv + 1)
  const next = itemAtLevel(lv + 1)
  const nextNote = next ? null : noteAtLevel(lv + 1)
  const nextTitle = nextTitleAfter(lv)
  const rewardPreview = next
    ? `${KIND_NAME[next.kind]}「${next.name}」`
    : nextNote
      ? `晚安小签「${nextNote.title}」+ ${levelBonusFor(lv + 1)} 颗糖`
      : `一小罐金平糖`
  return (
    <div className="level-card">
      <div className="level-top">
        <div className="level-head">
          <b>Lv.{lv}</b>
          <span className="level-title">{titleForLevel(lv)}</span>
        </div>
        <span className="level-candy"><Konpeito className="k" />{candy}</span>
      </div>
      <div className="bar"><i style={{ width: `${((candy - from) / (to - from)) * 100}%` }} /></div>
      <div className="level-next">
        再攒 {to - candy} 颗升到 Lv.{lv + 1} · 送你{rewardPreview}
        {nextTitle && nextTitle.level === lv + 1 ? ` · 解锁称号「${nextTitle.name}」` : ''}
      </div>
    </div>
  )
}

function Tasks({ p }: { p: Progress }) {
  const d = p.daily
  return (
    <>
      <ul className="list">
        {d.tasks.map((id) => {
          const t = TASKS[id]
          const done = d.done.includes(id)
          const n = Math.min(t.target, d.prog[t.metric] ?? 0)
          return (
            <li key={id} className={done ? 'done' : ''}>
              <span className="tick">{done && <IconCheck />}</span>
              <span className="grow">
                {t.title}
                {t.target > 1 && !done && <small className="count"> {n}/{t.target}</small>}
              </span>
              <span className="gain"><Konpeito className="k" />+{CANDY.task}</span>
            </li>
          )
        })}
        <li className={d.bonus ? 'done bonus' : 'bonus'}>
          <span className="tick">{d.bonus && <IconCheck />}</span>
          <span className="grow">三个都做完</span>
          <span className="gain"><Konpeito className="k" color="#F7D58A" />+{CANDY.allTasks}</span>
        </li>
      </ul>
      <p className="note center">每天凌晨 4 点换新任务，没做完也没关系～</p>
    </>
  )
}

function Achievements({ p }: { p: Progress }) {
  const got = ACHS.filter((a) => p.ach[a.id]).length
  return (
    <>
      <p className="note center">已经拿到 {got} / {ACHS.length} 个</p>
      <ul className="list ach">
        {ACHS.map((a) => {
          const on = !!p.ach[a.id]
          return (
            <li key={a.id} className={on ? 'done' : 'locked'}>
              <Medal on={on} />
              <span className="grow">
                {a.title}
                <small>{a.desc}</small>
              </span>
              <span className="gain"><Konpeito className="k" />+{a.reward}</span>
            </li>
          )
        })}
      </ul>
    </>
  )
}

function Stats({ p }: { p: Progress }) {
  const col = (d: Difficulty) => p.stats[d]
  const rows: [string, (d: Difficulty) => string][] = [
    ['玩了', (d) => `${col(d).played} 局`],
    ['赢了', (d) => `${col(d).won} 局`],
    ['胜率', (d) => (col(d).played ? `${Math.round((col(d).won / col(d).played) * 100)}%` : '—')],
    ['最快', (d) => (col(d).bestTime === null ? '—' : fmtTime(col(d).bestTime!))],
    ['最高分', (d) => (col(d).bestScore ? String(col(d).bestScore) : '—')],
    ['最长连胜', (d) => `${col(d).bestStreak} 局`],
    ['现在连胜', (d) => `${col(d).streak} 局`],
  ]
  return (
    <>
      <table className="stats">
        <thead><tr><th /><th>单色</th><th>双色</th></tr></thead>
        <tbody>
          {rows.map(([label, f]) => (
            <tr key={label}><td>{label}</td><td>{f(1)}</td><td>{f(2)}</td></tr>
          ))}
        </tbody>
      </table>
      <div className="totals">
        <div><small>一共攒了</small><b><Konpeito className="k" />{p.candy}</b></div>
        <div><small>一共收齐</small><b>{p.sets} 串</b></div>
      </div>
    </>
  )
}

type DressCat = 'back' | 'bg' | 'face' | 'anim'
const DRESS_CATS: [DressCat, string][] = [['back', '牌背'], ['bg', '背景'], ['face', '牌面'], ['anim', '动画']]

function Dress({ level, prefs, onEquip, onPreview }: {
  level: number
  prefs: Prefs
  onEquip: (kind: ItemKind, id: string) => void
  onPreview: (item: Item) => void
}) {
  const [cat, setCat] = useState<DressCat>('back')
  const chosen: Partial<Record<ItemKind, string>> = { back: prefs.back, bg: prefs.bg, face: prefs.face, win: prefs.winAnim }
  const section = (kind: ItemKind, note?: string, showLabel = false) => (
    <>
      {showLabel && <div className="row-label">{KIND_NAME[kind]}</div>}
      {note && <p className="note">{note}</p>}
      <div className={`dress-grid ${kind}`}>
        {ITEMS.filter((i) => i.kind === kind).map((i) => {
          const locked = i.level > level
          const on = chosen[kind] === i.id
          // 升级动画没有"选"这回事，点了就是看一看
          const tap = kind === 'levelup' ? () => onPreview(i) : () => onEquip(kind, i.id)
          return (
            <div key={i.id} className="dress-wrap">
              <button className={`dress${on ? ' on' : ''}${locked ? ' locked' : ''}`} disabled={locked} onClick={tap}>
                <ItemTile item={i} />
                <span className="dress-name">{i.name}</span>
                {locked && <span className="dress-lock"><IconLock />Lv.{i.level}</span>}
              </button>
              {kind === 'win' && !locked && (
                <button className="dress-play" onClick={() => onPreview(i)} aria-label={`看一看${i.name}`}>▶</button>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
  return (
    <>
      <div className="subtabs" role="tablist" aria-label="装扮分类">
        {DRESS_CATS.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={cat === id} className={cat === id ? 'on' : ''} onClick={() => setCat(id)}>
            {label}
          </button>
        ))}
      </div>
      {cat === 'back' && section('back')}
      {cat === 'bg' && section('bg')}
      {cat === 'face' && section('face', '换一套牌面纸色和花色，打双色换换心情。')}
      {cat === 'anim' && (
        <>
          {section('win', '赢了以后播哪一个。点右上角的 ▶ 可以先看一看。', true)}
          {section('levelup', '升级时会从解锁的里面随机挑一个。点一下就能看一看。', true)}
        </>
      )}
    </>
  )
}

function Notes({ level }: { level: number }) {
  const notes = unlockedNotes(level)
  const nextTitle = nextTitleAfter(level)
  return (
    <>
      <p className="note center">
        已收集 {notes.length} / {GOODNIGHT_NOTES.length} 张晚安小签
        {nextTitle ? ` · Lv.${nextTitle.level} 解锁称号「${nextTitle.name}」` : ''}
      </p>
      {notes.length === 0 ? (
        <p className="note center">继续升级就能收到猫猫、狐狸、银狼和星月的晚安小签啦～</p>
      ) : (
        <ul className="notes-list">
          {notes.slice().reverse().map((n) => (
            <li key={n.id} className="note-card">
              <div className="note-card-ic"><NoteEmblem icon={n.icon} /></div>
              <div className="note-card-body">
                <div className="note-card-title">{n.title}</div>
                <div className="note-card-text">{n.text}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export function GrowthSheet({ p, prefs, initial, onEquip, onPreview, onClose }: {
  p: Progress
  prefs: Prefs
  initial: GrowthTab
  onEquip: (kind: ItemKind, id: string) => void
  onPreview: (item: Item) => void
  onClose: () => void
}) {
  const [tab, setTab] = useState<GrowthTab>(initial)
  const lv = levelFor(p.candy)
  return (
    <Sheet title="成长" onClose={onClose} tall>
      <LevelCard candy={p.candy} />
      <div className="tabs" role="tablist">
        {TABS.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="tab-body">
        {tab === 'tasks' && <Tasks p={p} />}
        {tab === 'ach' && <Achievements p={p} />}
        {tab === 'stats' && <Stats p={p} />}
        {tab === 'dress' && <Dress level={lv} prefs={prefs} onEquip={onEquip} onPreview={onPreview} />}
        {tab === 'notes' && <Notes level={lv} />}
      </div>
      <button className="btn text" onClick={onClose}>好了</button>
    </Sheet>
  )
}
