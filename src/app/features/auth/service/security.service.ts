import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../../../models/user.interface';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environments';

@Injectable({
  providedIn: 'root',
})
export class SecurityService {
  
  theUser = new BehaviorSubject<User>({} as User);
  constructor(private http: HttpClient) {}


  login(user: User): Observable<User> {
    return this.http.post<User>(`${environment.security_module}/auth/login`, user);
  }
}
