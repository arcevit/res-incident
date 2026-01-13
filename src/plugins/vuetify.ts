import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#7B144B',
          secondary: '#17233E',
          primaryFade: '#F1E7EC',
          error: '#C80046',
          info: '#4285F4',
          success: '#4CAF50',
          warning: '#FEBE11',
          background: '#F9F9F9',
          border: '#D1D1D1',
          textPrimary: '#17233E',
        },
      },
    },
  },
})

export default vuetify
