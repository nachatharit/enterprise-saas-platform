import '@mdi/font/css/materialdesignicons.css';
import 'vuetify/styles';
import { createVuetify } from 'vuetify';

export const vuetify = createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#3949AB',
          secondary: '#5C6BC0',
          background: '#F5F6FA',
          surface: '#FFFFFF',
          success: '#2E7D32',
          warning: '#ED6C02',
          error: '#D32F2F',
        },
      },
      dark: {
        dark: true,
        colors: {
          primary: '#7986CB',
          secondary: '#9FA8DA',
          background: '#121418',
          surface: '#1C1F26',
        },
      },
    },
  },
  defaults: {
    VBtn: { variant: 'flat', rounded: 'lg' },
    VCard: { rounded: 'lg', elevation: 0, border: true },
    VTextField: { variant: 'outlined', density: 'comfortable' },
  },
});
