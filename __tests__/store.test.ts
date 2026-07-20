import { describe, it, expect } from 'vitest'
import { applyModifiers } from '@/lib/store'
import { CH1_INITIAL_STATE } from '@/lib/game-state'

describe('applyModifiers', () => {
  it('applies stacysWatch correctly', () => {
    const nextState = applyModifiers(CH1_INITIAL_STATE, {
      stacysWatch: true,
      weightOfBen: false,
      brokeParker: false,
      toomesKnows: false
    })
    
    expect(nextState.nypdTrust).toBe('hunted')
    expect(nextState.bensFate).toBe(CH1_INITIAL_STATE.bensFate)
  })

  it('applies weightOfBen correctly', () => {
    const nextState = applyModifiers(CH1_INITIAL_STATE, {
      stacysWatch: false,
      weightOfBen: true,
      brokeParker: false,
      toomesKnows: false
    })
    
    expect(nextState.bensFate).toBe('died')
    expect(nextState.nypdTrust).toBe(CH1_INITIAL_STATE.nypdTrust)
  })

  it('applies multiple modifiers correctly', () => {
    const nextState = applyModifiers(CH1_INITIAL_STATE, {
      stacysWatch: true,
      weightOfBen: true,
      brokeParker: true,
      toomesKnows: true
    })
    
    expect(nextState.nypdTrust).toBe('hunted')
    expect(nextState.bensFate).toBe('died')
    expect(nextState.financialStability).toBe('desperate')
    expect(nextState.vultureGrievanceWeight).toBe(20)
  })
})
