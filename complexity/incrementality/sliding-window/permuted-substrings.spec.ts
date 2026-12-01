import { describe, expect, it } from "vitest";

const histogramOfDigits = (s:string): number[] => {
    const arr = new Array(10).fill(0);
    for(let c of s) {
        arr[c as unknown as number] += 1;
    }

    return arr;
}

const isEqual = (a: number[], b: number[]): boolean => {
    if(a.length !== b.length) {
        return false;
    }

    for(let i = 0; i < a.length; i++) {
        if(a[i] !== b[i]) {
            return false;
        }
    }

    return true;
}

const numOfSubstringsWithPermutation = (s: string, x: string): number => {
    const n = x.length;
    const m = s.length;

    let numOfOccurences = 0;
    
    const sArr = histogramOfDigits(s)
    let xArr = null;
    for (let i = 0; i < n - m; i++) {
        if(xArr === null) {
            xArr = histogramOfDigits(x.substring(i, i+m));            
        } else {
            xArr[x[i-1]]--;
            xArr[x[i+m-1]]++;
        }

        if(isEqual(xArr, sArr)) {
            numOfOccurences += 1;
        }

    }
    return numOfOccurences;
}

describe('numOfSubstringsWithPermutation', () => {
    describe('arrayFromSubstring', () => {
        it('returns array of counters for each number how many occurences are', () => {
            expect(histogramOfDigits("5442")).toEqual([0, 0, 1, 0, 2, 1, 0, 0, 0, 0])
        })
    })
    it('returns number of substrings that match permutationally', () => {
        const s = "242"
        const x = "5242245422"

        expect(numOfSubstringsWithPermutation(s, x)).toBe(3)
    })
});
