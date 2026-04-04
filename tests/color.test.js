import { test, describe } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { Color } from "../dist/index.module.js";

describe("Testing `Color`", { concurrency: false }, () => {
    test("`Color` default constructor is white", () => {
        const color = new Color()
        const expected = new Color(1, 1, 1, 1)

        deepStrictEqual(color, expected)
    })

    test("`Color.set` sets correctly", () => {
        const color = Color.set(0.25, 0.5, 0.75, 0.9)
        const expected = new Color(0.25, 0.5, 0.75, 0.9)

        deepStrictEqual(color, expected)
    })

    test("`Color.copy` copies correctly", () => {
        const color = new Color(0.1, 0.2, 0.3, 0.4)
        const expected = Color.copy(color)

        deepStrictEqual(color, expected)
    })

    test("`Color.clone` creates a new copy", () => {
        const color = new Color(0.1, 0.2, 0.3, 0.4)
        const clone = color.clone()

        deepStrictEqual(clone, color)
        strictEqual(clone === color, false)
    })

    test("instance `set` mutates in place", () => {
        const color = new Color(0.1, 0.2, 0.3, 0.4)
        const actual = color.set(0.5, 0.6, 0.7, 0.8)
        const expected = new Color(0.5, 0.6, 0.7, 0.8)

        deepStrictEqual(actual, expected)
        strictEqual(actual === color, true)
    })

    test("instance `copy` mutates in place", () => {
        const color = new Color(0.1, 0.2, 0.3, 0.4)
        const actual = color.copy(new Color(0.5, 0.6, 0.7, 0.8))
        const expected = new Color(0.5, 0.6, 0.7, 0.8)

        deepStrictEqual(actual, expected)
        strictEqual(actual === color, true)
    })

    test("instance `add` is pure", () => {
        const color1 = new Color(0.1, 0.2, 0.3, 0.5)
        const color2 = new Color(0.5, 0.3, 0.3, 0.3)
        const actual = color1.add(color2)
        const expected = new Color(0.6, 0.5, 0.6, 0.4)

        deepStrictEqual(actual, expected)
        strictEqual(actual === color1, false)
    })

    test("instance `darken` is pure", () => {
        const color = new Color(0.8, 0.6, 0.4, 0.2)
        const actual = color.darken(0.5)
        const expected = new Color(0.4, 0.3, 0.2, 0.2)

        deepStrictEqual(actual, expected)
        strictEqual(actual === color, false)
    })

    test("instance `lighten` is pure", () => {
        const color = new Color(0.1, 0.4, 0.6, 0.8)
        const actual = color.lighten(0.5)
        const expected = new Color(0.55, 0.7, 0.8, 0.8)

        deepStrictEqual(actual, expected)
        strictEqual(actual === color, false)
    })

    test("instance `lerp` is pure", () => {
        const from = new Color(0, 0, 0, 0)
        const to = new Color(1, 1, 1, 1)
        const actual = from.lerp(to, 0.25)
        const expected = new Color(0.25, 0.25, 0.25, 0.25)

        deepStrictEqual(actual, expected)
        strictEqual(actual === from, false)
    })

    test("instance `random` is pure", () => {
        const originalRandom = Math.random
        Math.random = () => 0.5

        const color = new Color(0.1, 0.2, 0.3, 0.4)
        const actual = color.random()
        const expected = new Color(0.5, 0.5, 0.5, 1)

        Math.random = originalRandom

        deepStrictEqual(actual, expected)
        strictEqual(actual === color, false)
    })

    test("`Color.add` operates correctly", () => {
        const color1 = new Color(0.1, 0.2, 0.3, 0.4)
        const color2 = new Color(0.5, 0.4, 0.3, 0.2)
        const expected = new Color(0.6, 0.6000000000000001, 0.6, 0.30000000000000004)
        const actual = Color.add(color1, color2)

        deepStrictEqual(actual, expected)
    })

    test("`Color.subtract` operates correctly", () => {
        const color1 = new Color(0.6, 0.6, 0.6, 0.4)
        const color2 = new Color(0.1, 0.2, 0.3, 0.2)
        const expected = new Color(0.5, 0.39999999999999997, 0.3, 0.30000000000000004)
        const actual = Color.subtract(color1, color2)

        deepStrictEqual(actual, expected)
    })

    test("`Color.lighten` operates correctly", () => {
        const color = new Color(0.2, 0.4, 0.6, 0.8)
        const expected = new Color(0.6000000000000001, 0.7, 0.8, 0.8)
        const actual = Color.lighten(color, 0.5)

        deepStrictEqual(actual, expected)
    })

    test("`Color.lerp` operates correctly", () => {
        const from = new Color(0, 0, 0, 0)
        const to = new Color(1, 1, 1, 1)
        const expected = new Color(0.25, 0.25, 0.25, 0.25)
        const actual = Color.lerp(from, to, 0.25)

        deepStrictEqual(actual, expected)
    })

    test("`Color.random` generates valid channels", () => {
        const originalRandom = Math.random
        Math.random = () => 0.5

        const actual = Color.random()
        const expected = new Color(0.5, 0.5, 0.5, 1)

        Math.random = originalRandom

        deepStrictEqual(actual, expected)
    })

    test("`Color.fuzzyEqual` compares channels with tolerance", () => {
        const color1 = new Color(0.1, 0.2, 0.3, 0.4)
        const color2 = new Color(0.100005, 0.199995, 0.300004, 0.400004)

        strictEqual(Color.fuzzyEqual(color1, color2), true)
        strictEqual(color1.fuzzyEqual(color2), true)
        strictEqual(Color.fuzzyEqual(color1, color2, 0.000001), false)
        strictEqual(color1.fuzzyEqual(color2, 0.000001), false)
    })

    test("`Color` is iterable", () => {
        const color = new Color(1, 2, 3, 4)

        deepStrictEqual([...color], [1, 2, 3, 4])
    })

    test("`Color` constants are defined", () => {
        deepStrictEqual(Color.BLACK, new Color(0, 0, 0, 1))
        deepStrictEqual(Color.WHITE, new Color(1, 1, 1, 1))
        deepStrictEqual(Color.RED, new Color(1, 0, 0, 1))
        deepStrictEqual(Color.GREEN, new Color(0, 1, 0, 1))
        deepStrictEqual(Color.BLUE, new Color(0, 0, 1, 1))
        deepStrictEqual(Color.YELLOW, new Color(1, 1, 0, 1))
        deepStrictEqual(Color.PURPLE, new Color(1, 0, 1, 1))
        deepStrictEqual(Color.CYAN, new Color(0, 1, 1, 1))
    })
})
