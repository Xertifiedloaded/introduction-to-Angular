import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
// This tells Angular:
// - Provide the router.
// - Provide HttpClient.
// - Run your authentication interceptor on outgoing HTTP requests.
import { routes } from './app.routes';
import { authInterceptor } from './interceptor/auth-interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    provideHttpClient(
      withInterceptors([authInterceptor])
    )
  ]
};