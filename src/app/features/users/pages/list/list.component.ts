import { Component, OnInit } from '@angular/core';
import { UserService } from '../../service/user.service';
import { User } from '../../models/user.interface';
import { toast } from 'ngx-sonner';
import { GenericTableComponent } from '../../../../components/tables/generic-table.component';
import {
  TableAction,
  TableActionEvent,
  TableColumn,
} from '../../../../components/tables/table.types';


@Component({
  selector: 'app-list',
  imports: [GenericTableComponent],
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
  readonly actions: TableAction[] = [{ id: 'view', label: 'View' }]

  constructor(private service: UserService) {
    this.users = []
  }

  ngOnInit(): void {
    this.list();
    
  }

  list() {      // El suscribe es lo mismo que el await, espera a que el método devuelva lo que debe devolver.
    this.service.list().subscribe(data => {
      this.users = data
      toast.success('Users loaded successfully')
      console.log(JSON.stringify(this.users))

      // YA FUNCIONA!, este es el controlador que recibe los datos, el service es quien hace la comunicación con el backend
    })
  }

  view(id: number) {
    toast.warning('Esa función no ha sido implementada aún')
  }

  handleTableAction(event: TableActionEvent<User>): void {
    if (event.action === 'view') {
      this.view(event.row.id)
    }
  }

}
