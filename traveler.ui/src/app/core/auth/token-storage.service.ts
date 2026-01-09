import {Injectable} from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {Router} from "@angular/router";

const TOKEN_KEY = 'AuthToken';
const FIREBASE_TOKEN_KEY = 'FirebaseToken';
const USERNAME_KEY = 'AuthUsername';
const AUTHORITIES_KEY = 'AuthAuthorities';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {
  private roles: Array<string> = [];
  private _usernameSource = new BehaviorSubject<string>(this.getUsername());
  username$ = this._usernameSource.asObservable();
  private _authoritiesSource = new BehaviorSubject<string[]>([]);
  authorities$ = this._authoritiesSource.asObservable();

  constructor(private router: Router) {
  }

  logout() {
    window.localStorage.clear();
    this.router.navigate(['login']);
    this._usernameSource.next('');
  }

  public saveToken(token: string) {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.setItem(TOKEN_KEY, token);
  }

  public tokenExpired(token: string) {
    const expiry = (JSON.parse(atob(token.split('.')[1]))).exp;
    return (Math.floor((new Date).getTime() / 1000)) >= expiry;
  }


  public getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  public saveFirebaseToken(token: string) {
    window.localStorage.removeItem(FIREBASE_TOKEN_KEY);
    window.localStorage.setItem(FIREBASE_TOKEN_KEY, token);
  }

  public getFirebaseToken(): string | null {
    return localStorage.getItem(FIREBASE_TOKEN_KEY);
  }


  public saveUsername(username: string) {
    window.localStorage.removeItem(USERNAME_KEY);
    window.localStorage.setItem(USERNAME_KEY, username);
    this._usernameSource.next(username);
  }

  public getUsername(): string {
    return localStorage.getItem(USERNAME_KEY) ? String(localStorage.getItem(USERNAME_KEY)) : '';
  }

  public saveAuthorities(authorities: string[]) {
    window.localStorage.removeItem(AUTHORITIES_KEY);
    window.localStorage.setItem(AUTHORITIES_KEY, JSON.stringify(authorities));
    this._authoritiesSource.next(this.getAuthorities());
  }

  public getAuthorities(): string[] {
    this.roles = [];

    if (localStorage.getItem(TOKEN_KEY)) {
      const authorities = localStorage.getItem(AUTHORITIES_KEY);
      if (authorities !== null) {
        JSON.parse(authorities).forEach((authority: { authority: string; }) => {
          this.roles.push(authority.authority);
        });
      }

    }

    return this.roles;
  }

  userHasRole(role: string) {
    return this.getAuthorities().includes(role);
  }
}
