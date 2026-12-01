import { describe, expect, it } from "vitest";

const hasSuccessfulMatchesInARow = (matchesOutcome: number[], p: number, k: number): boolean => {
    let numOfSuccessfulMatches = 0;
    for(let i = 0; i < matchesOutcome.length; i++) {
        if(matchesOutcome[i] >= p) {
            numOfSuccessfulMatches += 1;
            if(numOfSuccessfulMatches >= k) {
                return true;
            }
        } else {
            numOfSuccessfulMatches = 0;
        }
    }
    return false;
}

describe('hasSuccessfulMatchesInARow', () => {
    it('returns true as there are 3 matches with score above 30', () => {
        expect(hasSuccessfulMatchesInARow([38, 30, 32, 28, 35], 30, 3)).toBe(true);
    })

    it('returns false as there are 3 matches with score above 30', () => {
        expect(hasSuccessfulMatchesInARow([38, 30, 28, 32, 35], 30, 3)).toBe(false);
    })
})