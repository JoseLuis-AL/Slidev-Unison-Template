// Paleta de colores base.
export const defaultPalette = {
  primary:  '#00529e',
  secondary:'#f8bb00',
  tertiary: '#044172',
  title:    '#065cab',
  subtitle: '#cf9529',
  txt:      '#282828',
  bold:     '#282828',
  italic:   '#03658c',
}

// Definición de props estándar.
export const themeProps = {
  primaryColor:   { type: String, default: defaultPalette.primary   },
  secondaryColor: { type: String, default: defaultPalette.secondary },
  tertiaryColor:  { type: String, default: defaultPalette.tertiary  },
  titleColor:     { type: String, default: defaultPalette.title     },
  subtitleColor:  { type: String, default: defaultPalette.subtitle  },
  txtColor:       { type: String, default: defaultPalette.txt       },
  boldColor:      { type: String, default: defaultPalette.bold      },
  italicColor:    { type: String, default: defaultPalette.italic    },
}