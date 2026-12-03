import { describe, expect, it } from "vitest";

const isSameParity = (a: number, b: number): boolean => {
    return a % 2 === b % 2;
}

const segmentsWithSameParity = (input: number[]): number => {
    let count = 0;
    let currCount = 0;

    for(let i = 0; i < input.length; i++) {
        if(i === 0 || isSameParity(input[i], input[i-1])) {
            currCount += 1;            
        } else {
            currCount = 1;
        }

        count += currCount;
    }
    return count;
}

describe('segmentsWithSameParity', () => {
    it('returns number of segments with the same parity', () => {
        // segments are: 1; 1,3; 1,3,5; 3; 3,5; 5; 2; 2,4; 4
        expect(segmentsWithSameParity([1, 3, 5, 2, 4])).toBe(9);
    })
})