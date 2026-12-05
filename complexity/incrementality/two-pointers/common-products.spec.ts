import { describe, expect, it } from "vitest"

const commonProducts = (storeA: number[], storeB: number[], storeC: number[]): number[] => {
    const common: number[] = []
    const n = storeA.length;
    const m = storeB.length;
    const l = storeC.length;

    let i = 0, j = 0, k = 0;
    while (i < n && j < m && k < l) {
        if (storeA[i] === storeB[j] && storeB[j] === storeC[k]) {
            common.push(storeA[i])
            i++;
            j++;
            k++;
        } else {
            if (storeA[i] < storeB[j]) {
                i++;
            } else if (storeA[i] > storeB[j]) {
                j++;
            } else if(storeB[j] < storeC[k]) {
                j++;
            } else if(storeB[j] > storeC[k]) {
                k++;
            }
        }
    }

    return common;
}

describe('commonProducts', () => {
    describe('when given list of sorted products in three stores', () => {
        it('returns single product that is common in all three of them', () => {

            const storeA = [1, 5, 6, 7, 10];
            const storeB = [4, 5, 9, 10, 17];
            const storeC = [4, 5, 6, 10, 13]
            expect(commonProducts(storeA, storeB, storeC)).toEqual([5, 10])
        })
    })
})