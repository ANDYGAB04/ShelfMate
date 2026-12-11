import {inject, Injectable, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {JwtHelperService} from '@auth0/angular-jwt';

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

  isTokenNotValid() {
    return !this.isTokenValid()
  }

  private isTokenValid() {
    const token = this.token;
    if (!token) {
      return false
    }
    const jwtHelper = new JwtHelperService();
    const isTokenExpired = jwtHelper.isTokenExpired(token)
    if (isTokenExpired) {
      localStorage.clear()
      return false
    }
    return true;
  }
}
