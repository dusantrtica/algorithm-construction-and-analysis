import { describe, expect, it } from "vitest";

const maxSegmentSum = (input: number[]): number => { 
    let largestSumSoFar = input[0];
    let d = 0;

    for(let i = 0; i < input.length; i++) {
       d = Math.max(d + input[i], input[i])
       largestSumSoFar = Math.max(largestSumSoFar, d);
    }

    return largestSumSoFar;
}

describe('maxSegmentSum', () => {
    it('returns the largest sum of all segments', () => {
        expect(maxSegmentSum([-2, 3, 2, -3, -3, -2, 4, 5, -8, 3])).toBe(9)
    })

    it('returns largest sum when all elements are negative', () => {
        expect(maxSegmentSum([-3, -2, -5])).toBe(-2);
    });

    it('returns largest sum when negative elements are in the middle', () => {
        expect(maxSegmentSum([4, -1, -1, 5])).toBe(7);
    })

    it('returns largest sum when negative elements are at the bounds of the array', () => {
        expect(maxSegmentSum([-1, 1, 2, -1])).toBe(3);
    })
})