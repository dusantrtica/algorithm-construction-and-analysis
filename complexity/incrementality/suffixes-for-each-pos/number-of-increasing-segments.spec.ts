import { describe, expect, it } from "vitest";

const numOfIncreasingSegmets = (input: number[]): number => {
    let count = 0;
    let currentNumOfSegments = 0;
    for (let i = 0; i < input.length - 1; i++) {
        if (input[i] < input[i + 1]) {
            currentNumOfSegments += 1;
            count += currentNumOfSegments;
        } else {
            currentNumOfSegments = 0;
        }
    }

    return count;
}

describe('numOfIncreasingSegmets', () => {
    it('returns number of segments that increase', () => {
        expect(numOfIncreasingSegmets([1, 2, 3])).toBe(3);
    })

    it('returns number of segments that increase, case 2', () => {
        expect(numOfIncreasingSegmets([1, 3, 4, -2, 10])).toBe(4);
    })
})