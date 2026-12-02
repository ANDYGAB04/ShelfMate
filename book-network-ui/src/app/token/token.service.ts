import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  set token(token: string) {
    if (this.isBrowser) {
      localStorage.setItem('token', token);
    }
  }

  get token(): string | null {
    return this.isBrowser ? localStorage.getItem('token') : null;
  }
}
