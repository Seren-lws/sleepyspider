import { describe, expect, it } from 'vitest'
import { evaluateDeal, pickSmartSeed } from './deal'
import { newGame, serialize } from './engine'

describe('舒心发牌', () => {
  it('同一个基准种子挑出来的牌局完全一致，且可直接交给 newGame 重开', () => {
    const s1 = pickSmartSeed(2, true, 12345)
    const s2 = pickSmartSeed(2, true, 12345)
    expect(s1).toBe(s2)
    expect(serialize(newGame(2, s1))).toEqual(serialize(newGame(2, s2)))
  })

  it('挑出来的依然是完整的 104 张合法双色牌', () => {
    const seed = pickSmartSeed(2, true, 2026)
    const g = newGame(2, seed)
    const all = [...g.cols.flat(), ...g.stock]
    expect(all).toHaveLength(104)
    expect(all.filter((c) => c.suit === 'h')).toHaveLength(52)
    const ids = all.map((c) => c.id).sort((a, b) => a - b)
    expect(ids).toEqual(Array.from({ length: 104 }, (_, i) => i))
  })

  it('双色模式下显著减少开局走不动和翻牌卡死的情况', () => {
    const N = 30
    let randScore = 0, smartScore = 0
    let randZeroOpen = 0, smartZeroOpen = 0
    let randFlipped = 0, smartFlipped = 0
    let randSets = 0, smartSets = 0

    for (let i = 1; i <= N; i++) {
      const rm = evaluateDeal(newGame(2, i * 97), true)
      randScore += rm.score
      randFlipped += rm.flipped
      randSets += rm.sets
      if (rm.openingMoves === 0) randZeroOpen++

      const sm = evaluateDeal(newGame(2, pickSmartSeed(2, true, i * 97)), true)
      smartScore += sm.score
      smartFlipped += sm.flipped
      smartSets += sm.sets
      if (sm.openingMoves === 0) smartZeroOpen++
    }

    expect(smartZeroOpen).toBe(0)
    expect(smartScore / N).toBeGreaterThan(randScore / N + 40)
    expect(smartFlipped / N).toBeGreaterThan(randFlipped / N)
    expect(smartSets / N).toBeGreaterThanOrEqual(randSets / N)
  })
})
