import { describe, expect, it } from "vitest"

const evenWithThreeDigits = (a: number, b: number, visit: (x: number) => void) => {
    if(a > b || b < 100) {
        return;
    }

    if(a < 100) {
        evenWithThreeDigits(100, b, visit);
    }

    if(100 <= a && a <= b && b < 1000) {
        if(a % 2 === 0) {
            visit(a);
            evenWithThreeDigits(a + 2, b, visit);
        } else {
            evenWithThreeDigits(a+1, b, visit);
        }
    }
}

describe('evenWithThreeDigits', () => {
    it('returns numbers that are even and belong to interval', () => {
        const a = 85;
        const b = 109
        const result: number[] = []
        evenWithThreeDigits(a, b, (x) => result.push(x));

        expect(result).toEqual([100, 102, 104, 106, 108])
    })
})
