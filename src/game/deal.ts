// 舒心发牌：从一批真实随机种子里挑出开局能展开、不会莫名卡死的那一局
// 返回的是普通种子，交给 newGame(difficulty, seed) 后依然是 100% 真实洗牌，兼容重开与存档
import {
  COLS, canDeal, canMove, collect, deal, findCompleted, hasEmptyCol, hints, moveCards, newGame,
  randomSeed, runStart, mulberry32, type Card, type Difficulty, type GameState,
} from './engine'

export interface DealMetrics {
  openingMoves: number
  flipped: number // 试玩翻开的盖牌数（满分 44）
  sets: number // 试玩收齐的串数（满分 8）
  maxEmpty: number // 试玩期间最多同时腾出过几个空列
  staticPenalty: number
  score: number
}

/** 检查开局和 5 轮发牌堆里有没有极端毒瘤分布（如一轮发 4 张同点数、开局满手 K） */
function staticPenalty(g: GameState): number {
  let penalty = 0
  const checkGroup = (cards: Card[], isOpening: boolean) => {
    const counts = new Uint8Array(14)
    for (const c of cards) counts[c.rank]++
    for (let r = 1; r <= 13; r++) {
      if (counts[r] >= 4) penalty += isOpening ? 40 : 30
      else if (counts[r] === 3) penalty += isOpening ? 12 : 8
    }
    if (counts[13] >= 3) penalty += isOpening ? 25 : 14
    if (counts[1] >= 3 && isOpening) penalty += 10
  }

  // 初始翻开的 10 张明牌
  checkGroup(g.cols.map((c) => c[c.length - 1]), true)

  // 5 轮发牌堆，每轮 10 张
  for (let i = 0; i < g.stock.length; i += COLS) {
    checkGroup(g.stock.slice(i, i + COLS), false)
  }
  return penalty
}

/** 轻量局面指纹，用来防止试玩器来回倒腾死循环 */
function fingerprint(s: GameState): string {
  let out = `${s.stock.length}|`
  for (let c = 0; c < COLS; c++) {
    const col = s.cols[c]
    for (let i = 0; i < col.length; i++) {
      const card = col[i]
      if (card.up) out += `${card.suit}${card.rank},`
    }
    out += ';'
  }
  return out
}

/** 挑出当前最值得走的一步（比提示略贪心，优先同花色、翻盖牌、腾空列） */
function pickGreedyMove(s: GameState): { from: number; idx: number; to: number; sc: number } | null {
  let best: { from: number; idx: number; to: number; sc: number } | null = null
  for (let from = 0; from < COLS; from++) {
    const col = s.cols[from]
    const rs = runStart(col)
    if (rs < 0) continue
    // 只考虑整串移动，外加能立刻拼成同花色的局部拆分，速度极快
    for (let idx = rs; idx < col.length; idx++) {
      const moving = col[idx]
      const parent = idx > 0 ? col[idx - 1] : null
      const onNatural = !!parent && parent.up && parent.rank === moving.rank + 1
      const onSameSuit = onNatural && parent!.suit === moving.suit
      const exposesDown = !!parent && !parent.up
      const clearsCol = idx === 0

      for (let to = 0; to < COLS; to++) {
        if (!canMove(s, from, idx, to)) continue
        const dst = s.cols[to]
        const top = dst[dst.length - 1]
        let sc: number
        if (!top) {
          if (clearsCol || onNatural) continue
          // 把压着盖牌的串挪到空列，非常值
          sc = exposesDown ? 85 : 22
        } else {
          const same = top.suit === moving.suit
          if (onSameSuit) {
            const joined = dst.length - runStart(dst) + col.length - idx
            if (!same || joined <= col.length - rs) continue
            sc = 240 + joined * 4
          } else if (onNatural) {
            if (!same) continue
            sc = 260 + (dst.length - runStart(dst)) * 2
          } else {
            sc = (same ? 300 : 120) + (clearsCol ? 70 : exposesDown ? 90 : 10)
          }
        }
        if (!best || sc > best.sc) best = { from, idx, to, sc }
      }
    }
  }
  return best
}

const countFaceDown = (s: GameState) => {
  let n = 0
  for (const col of s.cols) {
    for (const c of col) if (!c.up) n++
  }
  return n
}

/** 用不回溯的轻量自动打牌器试打一局，衡量这副牌能不能顺利展开 */
export function evaluateDeal(initial: GameState, allowEmpty = true): DealMetrics {
  const openingMoves = hints(initial, false).filter((h) => !('deal' in h)).length
  const penalty = staticPenalty(initial)

  // 开局一步都走不了的纯窒息局，直接给低分省掉试玩时间
  if (openingMoves === 0) {
    return { openingMoves: 0, flipped: 0, sets: 0, maxEmpty: 0, staticPenalty: penalty, score: -100 - penalty }
  }

  let s = initial
  const startDown = countFaceDown(s) // 44
  const seen = new Set<string>([fingerprint(s)])
  let maxEmpty = 0
  let steps = 0
  const MAX_STEPS = 180

  while (steps < MAX_STEPS) {
    // 凑齐 K→A 立刻收
    let completed = findCompleted(s)
    while (completed.length > 0) {
      s = collect(s, completed[0])
      completed = findCompleted(s)
    }
    if (s.done.length === 8) break

    const emptyNow = s.cols.reduce((acc, c) => acc + (c.length === 0 ? 1 : 0), 0)
    if (emptyNow > maxEmpty) maxEmpty = emptyNow

    const mv = pickGreedyMove(s)
    if (mv && mv.sc >= 120) {
      const next = moveCards(s, mv.from, mv.idx, mv.to)
      const fp = fingerprint(next)
      if (!seen.has(fp)) {
        seen.add(fp)
        s = next
        steps++
        continue
      }
    }

    // 尝试低优先级挪到空列
    if (mv && mv.sc >= 20) {
      const next = moveCards(s, mv.from, mv.idx, mv.to)
      const fp = fingerprint(next)
      if (!seen.has(fp)) {
        seen.add(fp)
        s = next
        steps++
        continue
      }
    }

    // 没好步子就发一轮牌
    if (canDeal(s, allowEmpty)) {
      s = deal(s)
      seen.add(fingerprint(s))
      steps++
      continue
    }

    // 严格模式下若有空列挡着发牌，随便塞一张过去继续试
    if (!allowEmpty && s.stock.length >= COLS && hasEmptyCol(s)) {
      const emptyIdx = s.cols.findIndex((c) => c.length === 0)
      const donor = s.cols.findIndex((c) => c.length > 1)
      if (emptyIdx >= 0 && donor >= 0) {
        s = moveCards(s, donor, s.cols[donor].length - 1, emptyIdx)
        steps++
        continue
      }
    }
    break
  }

  const flipped = startDown - countFaceDown(s)
  const sets = s.done.length

  // 综合评分：强调“能展开、不卡死”，但对双色刻意在 5 串左右温和饱和，避免专挑过于简单的送分局
  const effectiveSets = initial.difficulty === 2 ? Math.min(sets, 5) + Math.max(0, sets - 5) * 0.25 : sets
  const openingBonus = Math.min(openingMoves, 5) * 8
  const score =
    flipped * 4.5 +
    effectiveSets * 32 +
    Math.min(maxEmpty, 3) * 14 +
    openingBonus -
    penalty

  return { openingMoves, flipped, sets, maxEmpty, staticPenalty: penalty, score }
}

/**
 * 挑一个健康、有展开空间、不死局的真实随机种子。
 * 同一个 baseSeed 永远返回同一个好种子，方便测试复现。
 */
export function pickSmartSeed(
  difficulty: Difficulty,
  allowEmpty = true,
  baseSeed = randomSeed(),
): number {
  const rand = mulberry32(baseSeed)
  const candidates = difficulty === 2 ? 28 : 16
  // 达到这个分数就已经是非常顺滑又有思考空间的局，可以提前结束节省时间
  const goodEnough = difficulty === 2 ? 290 : 340

  let bestSeed = baseSeed
  let bestScore = -Infinity

  for (let i = 0; i < candidates; i++) {
    const seed = Math.floor(rand() * 2 ** 32)
    const m = evaluateDeal(newGame(difficulty, seed), allowEmpty)
    if (m.score > bestScore) {
      bestScore = m.score
      bestSeed = seed
    }
    if (bestScore >= goodEnough && i >= 6) break
  }

  return bestSeed
}
