import { fuzzyEqual, lerp } from 'hisabati'
/**
 * A color manipulation class.
 */
export class Color {

  r!: number

  b!: number

  g!: number

  a!: number

  /**
   * @param r - The red channel [0 .. 1].
   * @param g - The green channel [0 .. 1].
   * @param b - The blue channe; [0 .. 1].
   * @param alpha - The alpha channel [0 .. 1].
   */
  constructor(r = 1, g = 1, b = 1, alpha = 1) {
    Color.set(r, g, b, alpha, this)
  }

  /**
   * Set this color to the specified value.
   * @param  r - Red component [0 .. 255].
   * @param  g - Green component [0 .. 255].
   * @param  b - Blue component [0 .. 255].
   * @param alpha - Alpha value [0.0 .. 1.0].
   * @returns This color instance.
   */
  set(r: number, g: number, b: number, alpha = 1.0) {
    this.r = r
    this.g = g
    this.b = b
    this.a = alpha

    return this
  }

  /**
   * Create a new copy of this color object.
   * @returns Reference to the newly cloned object.
   */
  clone(): Color {
    return Color.copy(this)
  }

  /**
   * Copy a color object or CSS color into this one.
   * @param color
   * @returns This color instance.
   */
  copy(color: Color) {
    this.r = color.r
    this.g = color.g
    this.b = color.b
    this.a = color.a

    return this
  }

  /**
   * Blend this color with the given one using addition.
   *
   * @returns A new color instance.
   */
  add(color: Color) {
    return new Color(
      this.r + color.r,
      this.g + color.g,
      this.b + color.b,
      (this.a + color.a) / 2
    )
  }

  /**
   * Darken this color value by 0..1.
   *
   * @param scale
   * @returns A new color instance.
   */
  darken(scale: number) {
    return new Color(
      this.r * scale,
      this.g * scale,
      this.b * scale,
      this.a
    )
  }

  /**
   * Lighten this color value by 0..1.
   *
   * @param scale
   * @returns A new color instance.
   */
  lighten(scale: number) {
    return new Color(
      this.r + (1 - this.r) * scale,
      this.g + (1 - this.g) * scale,
      this.b + (1 - this.b) * scale,
      this.a
    )
  }

  /**
   * Linearly interpolate between this color and the given one.
   * @param color
   * @param alpha - With alpha = 0 being this color, and alpha = 1 being the given one.
   * @returns A new color instance.
   */
  lerp(color: Color, alpha: number) {
    return new Color(
      lerp(this.r, color.r, alpha),
      lerp(this.g, color.g, alpha),
      lerp(this.b, color.b, alpha),
      lerp(this.a, color.a, alpha)
    )
  }

  /**
   * Generate random r,g,b values for this color object.
   * @returns
   */
  random() {
    return new Color(
      Math.random(),
      Math.random(),
      Math.random(),
      1
    )
  }

  /**
   * Compare this color with another one using a tolerance.
   * @param color
   * @param tolerance - Maximum allowed per-channel difference.
   * @returns Whether all components are approximately equal.
   */
  fuzzyEqual(color: Color, tolerance = 0.00001) {
    return Color.fuzzyEqual(this, color, tolerance)
  }

  /**
   * Convert this color into plain serializable data.
   * @returns {ColorLike} A plain color object.
   */
  serialize(): ColorLike {
    return Color.serialize(this)
  }

  /**
   * @param r
   * @param g
   * @param b
   * @param a
   * @param color
   */
  static set(r: number, g: number, b: number, a: number, color = new Color()) {
    color.r = r
    color.g = g
    color.b = b
    color.a = a

    return color
  }

  /**
   * @param color
   * @param out
   */
  static copy(color: Color, out = new Color()) {
    return Color.set(color.r, color.g, color.b, color.a, out)
  }

  /**
   * @param color1
   * @param color2
   * @param out
   */
  static add(color1: Color, color2: Color, out = new Color()) {
    out.r = color1.r + color2.r
    out.g = color1.g + color2.g
    out.b = color1.b + color2.b
    out.a = (color1.a + color2.a) / 2

    return out
  }

  /**
   * @param color1
   * @param color2
   * @param out
   */
  static subtract(color1: Color, color2: Color, out = new Color()) {
    out.r = color1.r - color2.r
    out.g = color1.g - color2.g
    out.b = color1.b - color2.b
    out.a = (color1.a + color2.a) / 2

    return out
  }

  /**
   * @param color
   * @param scale
   * @param out
   */
  static darken(color: Color, scale: number, out = new Color()) {
    out.r = color.r * scale
    out.g = color.g * scale
    out.b = color.b * scale
    out.a = color.a

    return this
  }

  /**
   * @param color
   * @param scale
   * @param out
   */
  static lighten(color: Color, scale: number, out = new Color()) {
    out.r = color.r + (1 - color.r) * scale
    out.g = color.g + (1 - color.g) * scale
    out.b = color.b + (1 - color.b) * scale
    out.a = color.a

    return out
  }

  /**
   * @param from
   * @param to
   * @param t
   * @param out
   */
  static lerp(from: Color, to: Color, t: number, out = new Color()) {
    out.r = lerp(from.r, to.r, t)
    out.g = lerp(from.g, to.g, t)
    out.b = lerp(from.b, to.b, t)
    out.a = lerp(from.a, to.a, t)

    return out
  }

  /**
   * @param out
   * @returns
   */
  static random(out = new Color()) {
    return Color.set(
      Math.random(),
      Math.random(),
      Math.random(),
      1,
      out
    )
  }

  /**
   * Compare two colors using a tolerance.
   * @param color1
   * @param color2
   * @param tolerance - Maximum allowed per-channel difference.
   * @returns Whether all components are approximately equal.
   */
  static fuzzyEqual(color1: Color, color2: Color, tolerance = 0.00001) {
    return fuzzyEqual(color1.r, color2.r, tolerance)
      && fuzzyEqual(color1.g, color2.g, tolerance)
      && fuzzyEqual(color1.b, color2.b, tolerance)
      && fuzzyEqual(color1.a, color2.a, tolerance)
  }

  /**
   * Convert a color instance to a serializable plain object.
   * @param value - Color instance to convert.
   * @returns A plain object containing the color channels.
   */
  static serialize(value: Color): ColorLike {
    return {
      r: value.r,
      g: value.g,
      b: value.b,
      a: value.a
    }
  }

  /**
   * Copy serializable color data into a color instance.
   * @param value - Serialized color data.
   * @param out - Color instance to write into.
   * @returns The populated color instance.
   */
  static deserialize(value: ColorLike, out = new Color()): Color {
    out.r = value.r
    out.g = value.g
    out.b = value.b
    out.a = value.a

    return out
  }

  /**
   * Check whether a value matches the serialized color shape.
   * @param value - Value to validate.
   * @returns Whether the value is a valid serialized color.
   */
  static validateSerial(value: unknown): value is ColorLike {
    if (!value || typeof value !== 'object') {
      return false
    }

    if (!('r' in value) || !('g' in value) || !('b' in value) || !('a' in value)) {
      return false
    }

    return typeof value.r === 'number' &&
      typeof value.g === 'number' &&
      typeof value.b === 'number' &&
      typeof value.a === 'number'
  }

  /**
   * Allows for iteration of components.
   */
  *[Symbol.iterator](): IterableIterator<number> {
    yield this.r
    yield this.g
    yield this.b
    yield this.a
  }

  /** A black color constant. */
  static readonly BLACK = new Color(0, 0, 0)

  /** A white color constant. */
  static readonly WHITE = new Color(1, 1, 1)

  /** A red color constant. */
  static readonly RED = new Color(1, 0, 0)

  /** A green color constant. */
  static readonly GREEN = new Color(0, 1, 0)

  /** A blue color constant. */
  static readonly BLUE = new Color(0, 0, 1)

  /** A yellow color constant. */
  static readonly YELLOW = new Color(1, 1, 0)

  /** A purple color constant. */
  static readonly PURPLE = new Color(1, 0, 1)

  /** A cyan color constant. */
  static readonly CYAN = new Color(0, 1, 1)
}

/**
 * Serializable color channel data.
 */
export type ColorLike = {
  r: number;
  g: number;
  b: number;
  a: number;
}
