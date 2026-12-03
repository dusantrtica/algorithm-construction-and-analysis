import { describe, expect, it } from "vitest"

const earningsInInterval = (earnings: number[], a: number, b: number): number => {
    const prefixSum = new Array(earnings.length + 1).fill(0);
    for(let i = 0; i < earnings.length; i++) {
        prefixSum[i+1] = prefixSum[i] + earnings[i]
    }

    console.log(prefixSum)

    return prefixSum[b+1] - prefixSum[a]
}

describe('earningsInInterval', () => {
    describe('when given earnings for a period of 5 days', () => {
        it('should return correct value for total earnings', () => {
            expect(earningsInInterval([1, 2, 3, 4, 5], 0, 4)).toBe(15)
        });

        it('should return correct value for earnings from 1st to 3rd day', () => {
            expect(earningsInInterval([1, 2, 3, 4, 5], 1, 3)).toBe(9)
        })

        it('should correct value for earnings in a single day', () => {
            expect(earningsInInterval([1, 2, 3, 4, 5], 2, 2)).toBe(3)
        })
    })
})