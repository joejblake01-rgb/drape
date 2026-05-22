export const SWATCHES = {
  cream:    '#F0EBE0',
  navy:     '#2C3E6B',
  sage:     '#8B9E82',
  rust:     '#B5522A',
  camel:    '#C4906B',
  charcoal: '#3D3D3D',
  olive:    '#6B7355',
  sand:     '#D4C5A9',
  slate:    '#5A6A7A',
  ecru:     '#E8E0CC',
  moss:     '#5C6B4A',
  clay:     '#B86B4F',
} as const

export type SwatchKey = keyof typeof SWATCHES
