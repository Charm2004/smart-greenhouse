import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}
  private headers() {
    const t = localStorage.getItem('gh_token') || '';
    return { headers: new HttpHeaders({ Authorization: `Bearer ${t}` }) };
  }
  login(email: string, password: string) {
    return this.http.post<{token:string}>(`${environment.apiBase}/auth/login`, { email, password });
  }
  latest() {
    return this.http.get<any>(`${environment.apiBase}/telemetry/latest/${environment.deviceId}`, this.headers());
  }
  range(from: number, to: number) {
    return this.http.get<any[]>(`${environment.apiBase}/telemetry/range/${environment.deviceId}?from=${from}&to=${to}`, this.headers());
  }
  command(cmd: {fan:boolean, pump:boolean, light:boolean}) {
    return this.http.post(`${environment.apiBase}/command/${environment.deviceId}`, cmd, this.headers());
  }
  config(body:any) {
    return this.http.post(`${environment.apiBase}/command/config/${environment.deviceId}`, body, this.headers());
  }
}
