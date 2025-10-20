import { Component } from '@angular/core';
import { SplashScreen } from '@capacitor/splash-screen';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html'
})
export class AppComponent {
  constructor() {
    this.init();
  }

  async init() {
    // Espera tus inits (servicios, auth, etc.) y luego:
    await SplashScreen.hide();
  }
}
