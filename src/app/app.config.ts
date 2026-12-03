import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withRouterResources } from '@angular/router';
import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withRouterResources()
    ),
    providePrimeNG({
      theme:{
        preset:Aura,
        options:{
          darkModeSelector:false
        }
      },
      license:"eyJpZCI6IjQyZGE0NmU2LWU4YjUtNGRjYS1hYjQxLTA3ODk2ODFjODk1NyIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTA2MTU5NDQsImV4cCI6MTgyMjE1MTk0NH0.LUGusFmPBts4M05PKya3mbD_vaOmh6xqj8MC75NA03k4fX9goSlTQ_hcV7QhQe8JK9m5Ie5a18MxJpjnOAbxDg",

    })
  ]
};
