import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private key = 'gh_token';
  get token() { return localStorage.getItem(this.key) || ''; }
  set token(val: string) { localStorage.setItem(this.key, val); }
  logout(){ localStorage.removeItem(this.key); }
  get isAuthed(){ return !!this.token; }
}
