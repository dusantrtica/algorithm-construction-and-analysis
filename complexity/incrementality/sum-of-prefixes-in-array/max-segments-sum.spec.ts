import { describe, expect, it } from "vitest";

const maxSegmentSum = (input: number[]): number => {
    let prefixSum = 0;
    let minPrefixSum = prefixSum;

    let maxSum = input[0]
    for (let i = 0; i < input.length; i++) {
        prefixSum += input[i];

        maxSum = Math.max(maxSum, prefixSum);

        minPrefixSum = Math.min(minPrefixSum, prefixSum);
    }

    return maxSum - minPrefixSum;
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

    it('returns largest sum when negative elements are at the bounds of the array', () => {
        expect(maxSegmentSum([-2, 3, -1, 5, -6, 4])).toBe(7);
    })
})
