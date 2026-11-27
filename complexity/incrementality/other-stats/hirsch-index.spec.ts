import { describe, expect, it } from "vitest";

const hirschIndex = (h: number[]): number => {
    const b = new Array(h.length+1).fill(0);

    return 0;
}

describe('hirschIndex', () => {
    it('returns 5 for a given set of h values', () => {
        expect(hirschIndex([3, 5, 12, 7, 5, 9, 0, 17])).toBe(5)
    })
})