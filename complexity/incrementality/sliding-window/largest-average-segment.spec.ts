import { describe, expect, it } from "vitest"

const largestAverageSegment = (input: number[], k: number) => {
    let largestSumSoFar = 0;
    let startOfLargestIndex = 0;
    let n = input.length;
    
    for(let i = 0; i <= n - k; i++) {
        const currSum = input.slice(i, i+k).reduce((prev, curr) => prev + curr, 0);
        if(currSum >= largestSumSoFar) {
            largestSumSoFar = currSum;
            startOfLargestIndex = i;
        }
    }

    return startOfLargestIndex;
}

describe('largestAverageSegment', () => {
    it('returns average of the largest segment', () => {
        expect(largestAverageSegment([1.0, 5.0, 8.0, 2.0, 7.0], 3)).toBe(2)
    })
})