import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../service/user.service';
import { User } from '../../../../models/user.interface';
import { toast } from 'ngx-sonner';
import { GenericTableComponent } from '../../../../components/tables/generic-table.component';
import {
  TableAction,
  TableActionEvent,
  TableColumn,
} from '../../../../components/tables/table.types';


@Component({
  selector: 'app-list',
  imports: [GenericTableComponent, RouterLink],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})

// Este es el controlador
export class ListComponent implements OnInit {

  users: User[]
  readonly columns: TableColumn<User>[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    {
      key: 'twoFactorEnabled',
      label: '2FA',
      format: user => user.twoFactorEnabled ? 'Enabled' : 'Disabled',
    },
  ]
  readonly actions: TableAction[] = [
    { id: 'view', label: '' },
    { id: 'update', label: '' },
    { id: 'delete', label: '' },
  ]

  constructor(private service: UserService, private router: Router) {
    this.users = []
  }

  ngOnInit(): void {
    this.list();
    
  }

  list() {      // El suscribe es lo mismo que el await, espera a que el método devuelva lo que debe devolver.
    this.service.list().subscribe(data => {
      this.users = data

      // YA FUNCIONA!, este es el controlador que recibe los datos, el service es quien hace la comunicación con el backend
    })
  }

  view(id: number) {
    toast.warning('Esa función no ha sido implementada aún')
  }

  delete(id: number) {
    this.service.delete(id).subscribe({

      next: () => {
        toast.success('User deleted succesfully')
      },

      error: (error) => {

        toast.error("Failed to delete this user")
        console.error(error) // para debugs

      }
      
    })
  }

  handleTableAction(event: TableActionEvent<User>): void {
    if (event.action === 'view') {
      if (event.row.id === undefined) {
        toast.error('User ID is missing');
        return;
      }

      this.view(event.row.id)
    }

    if (event.action === 'update') {
      if (event.row.id === undefined) {
        toast.error('User ID is missing');
        return;
      }

      void this.router.navigate(['/users/update', event.row.id], {
        state: {
          name: event.row.name ?? '',
          email: event.row.email,
          twoFactorEnabled: event.row.twoFactorEnabled ?? false,
        },
      });
    }
    
    if(event.action === 'delete') {
      if(event.row.id === undefined) {
        toast.error('User ID is missing');
        return;
      }

      this.delete(event.row.id)
    }
  }

}
