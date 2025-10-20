import { bootstrapApplication } from '@angular/platform-browser';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';
import { HomePage } from './app/home/home.page';
import { appRouterProviders } from './app/app.routes';

import { defineCustomElements } from '@ionic/pwa-elements/loader';
import { SplashScreen } from '@capacitor/splash-screen';  // ✅ IMPORTANTE

defineCustomElements(window);

bootstrapApplication(HomePage, {
  providers: [
    provideIonicAngular(),
    provideHttpClient(),
    ...appRouterProviders,
  ],
}).then(() => {
  // ✅ OCULTA EL SPLASH CUANDO TODO YA CARGÓ
  setTimeout(() => {
    SplashScreen.hide();
  }, 1200); // 1200ms se ve profesional, no desaparece de golpe
}).catch(err => console.error(err));
