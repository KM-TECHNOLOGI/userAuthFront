import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { LoginRequest, SignupRequest, JwtResponse } from '../../models/auth.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api = environment.apiUrl + '/auth';

  constructor(private http: HttpClient) {}

  signup(data: SignupRequest): Observable<any> {
    return this.http.post(this.api + '/signup', data);
  }

  login(data: LoginRequest): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(this.api + '/login', data);
  }
}