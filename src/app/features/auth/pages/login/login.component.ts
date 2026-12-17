import { Component, OnDestroy, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.interface';
import { SecurityService } from '../../service/security.service';
import { toast } from 'ngx-sonner';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit, OnDestroy{

  theUser: User;

  constructor(
    private service: SecurityService,
    private router: Router
  ) {

    this.theUser = {email:"", password: ""}

  }

  ngOnInit(): void {
    
  }

  ngOnDestroy(): void {
    
  }

  login() {
    this.service.login(this.theUser).subscribe({
      next: (data) => {
        this.router.navigateByUrl('/users/list');
      }, error: (error) => {
        console.error('Error al iniciar sesión:', error);
        toast.error('Error en el logueo')
      }
    })
  }

}
