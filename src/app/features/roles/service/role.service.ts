import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Role } from 'src/app/models/role.interface';
import { environment } from 'src/environments/environments';

@Injectable({
  providedIn: 'root',
})

export class RoleService {

  constructor(private http: HttpClient) { }

  list(): Observable<Role[]> {
    return this.http.get<Role[]>(`${environment.security_module}/roles`)
  }

  create(role: Role): Observable<Role> {
    return this.http.post<Role>(`${environment.security_module}/roles`, role)
  }
  
}
