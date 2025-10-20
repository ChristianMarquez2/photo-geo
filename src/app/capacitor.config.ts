import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tuempresa.fotogeo',
  appName: 'foto-geo',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchAutoHide: false,          // No se oculta hasta que tú lo digas
      backgroundColor: '#ffffffff',   // Blanco opaco (ARGB)
      androidScaleType: 'CENTER_CROP' // Ajuste visual del splash
      // showSpinner: true,            // Opcional: spinner de carga
    }
  }
  // Nada más. No uses bundledWebRuntime ni plugins aquí.
};

export default config;
