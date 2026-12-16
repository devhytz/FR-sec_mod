import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environments';
import { User } from '../models/user.interface';

@Injectable({
  providedIn: 'root'
})

// El service es el encargado de la comunicación con el backend!!!!
// y despues le pasa los datos al list.component.ts que es el controlador
export class UserService {

  constructor(private http: HttpClient) { }

  list(): Observable<User[]> {  // El observable es basicamente el Promise
    return this.http.get<User[]>(`${environment.security_module}/users`)

  }

}