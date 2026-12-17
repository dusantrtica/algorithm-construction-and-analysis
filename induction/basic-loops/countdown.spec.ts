import { describe, expect, it } from "vitest"

const countdown = (b: number, visit: (x: number) => {}) => {
    if (b < 0) {
        return;
    }
    visit(b);
    countdown(b - 1, visit);
}

describe('countdown', () => {
    it('does counting backward from given number', () => {
        const b = 4;
        const result: number[] = [];
        const pushToResult = (x: number) => result.push(x);

        countdown(b, pushToResult);
        expect(result).toEqual([4, 3, 2, 1, 0])
    })
})