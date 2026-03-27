import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAnalytics, provideAnalytics } from '@angular/fire/analytics';
const firebaseConfig = {
  apiKey: 'AIzaSyBtKDn6iH2VhsW-J8RjOmmcBTcJvWc-m40',
  authDomain: 'eng-firebase-7e156.firebaseapp.com',
  projectId: 'eng-firebase-7e156',
  storageBucket: 'eng-firebase-7e156.firebasestorage.app',
  messagingSenderId: '599216446235',
  appId: '1:599216446235:web:3656b9d1ebfbf5b10691be',
  measurementId: 'G-FHGV64TBZN',
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
      theme: {
        preset: Aura,
      },
    }),
    // 1. Inizializza l'App Core
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    // 2. Fornisce il servizio Analytics a tutto il progetto
    provideAnalytics(() => getAnalytics()),
  ],
};
