import { describe, expect, it } from "vitest"

const hideSeekCount = (b: number, printFn: (x: number) => void) => {
    if(b === 0) {
        return;
    } else {
        hideSeekCount(b-5, printFn);
        printFn(b);
    }
}

describe('hideSeekCount', () => {
    it('counts to 100 using hide and seek pattern of counting', () => {
        const x = 100;
        const result: number[] = []
        hideSeekCount(x, (a: number) => result.push(a));

        expect(result).toEqual([
            5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100
        ])
    })
})