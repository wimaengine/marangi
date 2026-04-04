import {fuzzyEqual, lerp} from 'hisabati'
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
   * @returns  Reference to this object for method chaining.
   */
  set(r: number, g: number, b: number, alpha = 1.0) {
    Color.set(r, g, b, alpha, this)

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
   * @returns Reference to this object for method chaining.
   */
  copy(color: Color) {
    Color.copy(color, this)

    return this
  }

  /**
   * Blend this color with the given one using addition.
   *
   * @returns Reference to this object for method chaining.
   */
  add(color: Color) {
    Color.add(this, color, this)

    return this
  }

  /**
   * Darken this color value by 0..1.
   *
   * @param scale
   * @returns Reference to this object for method chaining.
   */
  darken(scale: number) {
    Color.darken(this, scale, this)

    return this
  }

  /**
   * Lighten this color value by 0..1.
   *
   * @param scale
   * @returns Reference to this object for method chaining.
   */
  lighten(scale: number) {
    Color.lighten(this, scale, this)

    return this
  }

  /**
   * Linearly interpolate between this color and the given one.
   * @param color
   * @param alpha - With alpha = 0 being this color, and alpha = 1 being the given one.
   * @returns Reference to this object for method chaining.
   */
  lerp(color: Color, alpha: number) {
    Color.lerp(this, color, alpha)

    return this
  }

  /**
   * Generate random r,g,b values for this color object.
   * @returns
   */
  random() {
    Color.random(this)

    return this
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
   * Allows for iteration of components.
   */
  *[Symbol.iterator]():IterableIterator<number> {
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
