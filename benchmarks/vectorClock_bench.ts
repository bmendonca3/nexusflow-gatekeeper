import { mergeClocks, VectorClock } from '../src/vectorClock';

function createLargeClock(size: number, start: number): VectorClock {
  const clock: VectorClock = {};
  for (let i = 0; i < size; i++) {
    clock[`client-${start + i}`] = i;
  }
  return clock;
}

const ITERATIONS = 10000;
const CLOCK_SIZE = 1000;

// Setup
const clock1 = createLargeClock(CLOCK_SIZE, 0);
const clock2 = createLargeClock(CLOCK_SIZE, CLOCK_SIZE / 2); // 50% overlap

console.log(`Benchmarking mergeClocks with ${ITERATIONS} iterations...`);
console.log(`Clock size: ${CLOCK_SIZE} keys`);

const start = performance.now();

for (let i = 0; i < ITERATIONS; i++) {
  mergeClocks(clock1, clock2);
}

const end = performance.now();
const totalTime = end - start;
const avgTime = totalTime / ITERATIONS;

console.log(`Total time: ${totalTime.toFixed(2)} ms`);
console.log(`Average time per op: ${avgTime.toFixed(4)} ms`);
