import { describe, expect, it } from "vitest"

const sortedSquaredNumbers = (input: number[]): number[] => {
    const n = input.length;
    const sortedArray = new Array(n);
    let i = 0, j = n-1;
    let k = n-1;
    while(i <= j) {
        if(Math.abs(input[i]) > Math.abs(input[j])) {
            sortedArray[k--] = input[i]*input[i];
            i++
        } else {
            sortedArray[k--] = input[j]*input[j];
            j--;
        }
    }

    return sortedArray;
}

describe('sortedSquaredNumbers', () => {
    describe('when all numbers are positive', () => {
        it('returns sorted array', () => {
            expect(sortedSquaredNumbers([1, 3, 5, 8])).toEqual([1, 9, 25, 64])
        })
    })
    describe('when all numbers are negative', () => {
        it('returns sorted array', () => {
            expect(sortedSquaredNumbers([-5, -3, -1])).toEqual([1, 9, 25])
        })
    })

    describe('when numbers are both positive and negative', () => {
        it('returns sorted array', () => {
            expect(sortedSquaredNumbers([-3, -1, 0, 1, 2, 5])).toEqual([0, 1, 1, 4, 9, 25])
        })
    })
})
