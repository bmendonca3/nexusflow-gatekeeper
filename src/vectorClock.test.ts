import { describe, it, expect } from 'vitest';
import { mergeClocks, VectorClock } from './vectorClock';

describe('mergeClocks', () => {
  it('should merge two empty clocks', () => {
    const local: VectorClock = {};
    const remote: VectorClock = {};
    const merged = mergeClocks(local, remote);
    expect(merged).toEqual({});
  });

  it('should merge empty local with populated remote', () => {
    const local: VectorClock = {};
    const remote: VectorClock = { A: 1, B: 2 };
    const merged = mergeClocks(local, remote);
    expect(merged).toEqual({ A: 1, B: 2 });
  });

  it('should merge populated local with empty remote', () => {
    const local: VectorClock = { A: 1, B: 2 };
    const remote: VectorClock = {};
    const merged = mergeClocks(local, remote);
    expect(merged).toEqual({ A: 1, B: 2 });
  });

  it('should merge disjoint clocks', () => {
    const local: VectorClock = { A: 1 };
    const remote: VectorClock = { B: 2 };
    const merged = mergeClocks(local, remote);
    expect(merged).toEqual({ A: 1, B: 2 });
  });

  it('should merge overlapping clocks taking the max', () => {
    const local: VectorClock = { A: 1, B: 2, C: 3 };
    const remote: VectorClock = { A: 2, B: 1, D: 4 };
    const merged = mergeClocks(local, remote);
    expect(merged).toEqual({ A: 2, B: 2, C: 3, D: 4 });
  });

  it('should not mutate inputs', () => {
      const local: VectorClock = { A: 1 };
      const remote: VectorClock = { A: 2 };
      mergeClocks(local, remote);
      expect(local).toEqual({ A: 1 });
      expect(remote).toEqual({ A: 2 });
  });
});
