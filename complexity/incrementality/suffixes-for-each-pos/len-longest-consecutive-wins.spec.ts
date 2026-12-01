import { describe, expect, it } from "vitest"


const lenOfLongestConsecutiveWins = (matchesOutcome: number[]): number => {
    let longest = 0;
    let currLen = 0;
    for(let i = 0; i < matchesOutcome.length-1; i++) {
        if(matchesOutcome[i+1] > 0 && matchesOutcome[i] <= matchesOutcome[i+1]) {
            currLen += 1;
            longest = Math.max(longest, currLen);
        } else {
            currLen = 0;
        }
    }
    return Math.max(currLen, longest);
}

describe('lenOfLongestConsecutiveWins', () => {
    it('returns 3 as there are 3 wins in the row', () => {
        expect(lenOfLongestConsecutiveWins([1,1,-1,1,1,1,-1,-1])).toBe(3);
    })

    it('returns 3 as there are 3 wins in the row even when there are 4 loses', () => {
        expect(lenOfLongestConsecutiveWins([1,1,-1,1,1,1,-1,-1, -1, -1])).toBe(3);
    })

    it('returns 0 when there are no wins', () => {
        expect(lenOfLongestConsecutiveWins([-1, -1, -1, -1])).toBe(0)
    })
})