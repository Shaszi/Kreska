function channel(value: number): number {
  const srgb = value / 255
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

function luminance(hex: string): number {
  const value = parseInt(hex.slice(1), 16)
  return (
    0.2126 * channel((value >> 16) & 255) +
    0.7152 * channel((value >> 8) & 255) +
    0.0722 * channel(value & 255)
  )
}

export function contrastRatio(a: string, b: string): number {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (lighter + 0.05) / (darker + 0.05)
}

/** Kolor po nałożeniu półprzezroczystej kreski na jednolite tło sRGB. */
export function blendHex(color: string, background: string, opacity: number): string {
  const channels = [1, 3, 5].map((i) => {
    const front = parseInt(color.slice(i, i + 2), 16)
    const back = parseInt(background.slice(i, i + 2), 16)
    return Math.round(front * opacity + back * (1 - opacity)).toString(16).padStart(2, '0')
  })
  return '#' + channels.join('')
}
