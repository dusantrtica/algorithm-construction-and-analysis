import { describe, expect, it } from "vitest";

const createBArray = (h: number[]): number[] => {
    const b = new Array(h.length + 1).fill(0);
    for (let i = 0; i < h.length; i++) {
        if (h[i] > h.length) {
            b[h.length] += 1;
        } else {
            b[h[i]] += 1;
        }
    }

    return b;
}

const hirschIndex = (h: number[]): number => {
    const b = createBArray(h);

    let bH = 0;

    for(let i = b.length-1; i >= 0; i--) {
        bH += b[i]
        if(bH >= i) {
            return i;
        }        
    }
    return 0;
}

describe('hirschIndex', () => {
    describe('createBArray', () => {
        it('returns b array for the input of h values', () => {
            expect(createBArray([3, 5, 12, 7, 5, 9, 0, 17])).toEqual([1, 0, 0, 1, 0, 2, 0, 1, 3])
        })
    })
    it('returns 5 for a given set of h values', () => {
        expect(hirschIndex([3, 5, 12, 7, 5, 9, 0, 17])).toBe(5)
    })

    it('returns 1, when there is only one paper with 10 citations', () => {
        expect(hirschIndex([20])).toBe(1);
    })

    it('returns 0 as there are no papers with citations', () => {
        expect(hirschIndex([0])).toBe(0)
    })
})