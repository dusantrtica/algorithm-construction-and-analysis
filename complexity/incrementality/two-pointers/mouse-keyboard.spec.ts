import { describe, expect, it } from "vitest";

const maxAmountSpent = (micePrices: number[], keyboardPrices: number[], budget: number): number => {
    micePrices.sort((a, b) => a - b);
    keyboardPrices.sort((a, b) => a - b);

    const n = micePrices.length;
    const m = keyboardPrices.length;

    let maxAmount = 0;
    let i = 0, j = m-1;

    while(i < n && j >= 0) {
        const curr = micePrices[i] + keyboardPrices[j];
        if(curr <= budget && maxAmount < curr) {
            maxAmount = curr;
        }
        
        if(curr <= budget) {
            i++;
        } else {
            j--;
        }
        
    }

    return maxAmount;
}

describe('maxAmountSpent', () => {
    it('returns 9 as that is the amount that a buyer can spend', () => {
        const micePrices = [3, 1];
        const keyboardPrices = [5, 8, 2];
        const budget = 10;

        expect(maxAmountSpent(micePrices, keyboardPrices, budget)).toBe(9)
    })
})