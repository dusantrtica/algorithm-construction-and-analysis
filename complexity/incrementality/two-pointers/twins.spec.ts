import { describe, expect, it } from "vitest";

const twins = (clothesA: number[], clothesB: number[]): number => {
    clothesA.sort((a, b) => Number(a) - Number(b));
    clothesB.sort((a, b) => Number(a) - Number(b));

    const n = clothesA.length;
    const m = clothesB.length;

    let i = 0, j = 0;
    let minDiff = Math.abs(clothesA[i] - clothesB[j]);

    while(i < n && j < m) {
        minDiff = Math.min(Math.abs(clothesA[i] - clothesB[j]), minDiff);
        if(clothesA[i] === clothesB[j]) {
            minDiff = 0;
            break;
        } else if(clothesA[i] < clothesB[j]) {
            i++;
        } else {
            j++;
        }
    }

    return minDiff;
}

describe('twins', () => {
    describe('when given prices of clothes for brother and sister', () => {
        it('returns the closest gap possible', () => {
            const clothesA = [4680, 2120, 7940, 11530, 17820];
            const clothesB = [850, 13420, 5770, 6300];

            expect(twins(clothesA, clothesB)).toBe(1090);
        })
    })
})