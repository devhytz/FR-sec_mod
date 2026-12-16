import { Component, OnInit } from '@angular/core';
import { UserService } from '../../service/user.service';
import { User } from '../../models/user.interface';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})

// Este es el controlador
export class ListComponent implements OnInit {

  users: User[]

  constructor(private service: UserService) {
    this.users = []
  }

  ngOnInit(): void {
    this.list();
    
  }

  list() {      // El suscribe es lo mismo que el await, espera a que el método devuelva lo que debe devolver.
    this.service.list().subscribe(data => {
      this.users = data
      console.log(JSON.stringify(this.users))
    })
  }

}
