import { describe, expect, it } from "vitest";

const arrayFromSubstring = (s:string): number[] => {
    const arr = new Array(10).fill(0);
    for(let c of s) {
        arr[c as unknown as number] += 1;
    }

    return arr;
}

const numOfSubstringsWithPermutation = (s: string, x: string): number => {
    const n = x.length;
    const m = s.length;
    
    return 0;
}

describe('numOfSubstringsWithPermutation', () => {
    describe('arrayFromSubstring', () => {
        it('returns array of counters for each number how many occurences are', () => {
            expect(arrayFromSubstring("5442")).toEqual([0, 0, 1, 0, 2, 1, 0, 0, 0, 0])
        })
    })
    it('returns number of substrings that match permutationally', () => {
        const s = "242"
        const x = "5242245422"

        expect(numOfSubstringsWithPermutation(s, x)).toBe(3)
    })
});
