// Cores do arco-iris — fonte de verdade para front e back
// Modelado como array para facilitar mudancas futuras
export const RAINBOW_COLORS = [
  'Vermelho',
  'Laranja',
  'Amarelo',
  'Verde',
  'Azul',
  'Anil',
  'Violeta',
] as const

export type RainbowColor = (typeof RAINBOW_COLORS)[number]
