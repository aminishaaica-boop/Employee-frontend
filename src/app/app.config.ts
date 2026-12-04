import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';


import { routes } from './app.routes';

import { provideToastr } from '@iqx-limited/ngx-toastr';
import { authInterceptor } from './core/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    
    provideToastr({ positionClass: 'toast-top-right', timeOut: 3000, progressBar: true, closeButton: true })
  ]
}