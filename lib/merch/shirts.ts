/**
 * Fabric colors the /merch previews sit on. They stand in for a shirt, not for anything on the site, so
 * they are data rather than design tokens, and they never reach a downloaded file.
 */
export const shirtColors = {
  black: "#141414",
  white: "#F4F4F2",
  gray: "#9A9A98",
  navy: "#1E2638",
} as const

export type ShirtColor = keyof typeof shirtColors

/** What a ready-made file is previewed on, by the shirt it is meant for. */
export const shirtForVariant = { dark: shirtColors.black, light: shirtColors.white } as const
