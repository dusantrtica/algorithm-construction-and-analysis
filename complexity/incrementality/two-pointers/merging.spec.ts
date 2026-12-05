import { describe, expect, it } from "vitest"

const merge = (a: number[], b: number[]): number[] => {
    const n = a.length;
    const m = b.length;
    const result = new Array(m + n).fill(0)

    let i = 0, j = 0, k = 0;
    while(i < n && j < m) {
        if(a[i] < b[j]) {
            result[k++] = a[i++];
        } else {
            result[k++] = b[j++]
        }
    }

    while(i < n) {
        result[k++] = a[i++]
    }

    while(j < m) {
        result[k++] = b[j++]
    }

    return result
}

describe('merge', () => {
    it('should merge 2 sorted arrays', () => {
        expect(merge([1,3,5,7], [2,4, 5])).toEqual([1,2,3,4,5,5,7])
    })
})