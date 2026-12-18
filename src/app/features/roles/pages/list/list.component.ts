import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TableAction, TableActionEvent, TableColumn } from 'src/app/components/tables/table.types';
import { Role } from 'src/app/models/role.interface';
import { RoleService } from '../../service/role.service';
import { toast } from 'ngx-sonner';
import { GenericTableComponent } from 'src/app/components/tables/generic-table.component';

@Component({
  selector: 'app-list',
  imports: [GenericTableComponent, RouterLink],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent implements OnInit {

  roles: Role[]

  readonly columns: TableColumn<Role>[] = [
    {key: 'id', label: 'ID'},
    {key: 'name', label: 'Name'},
    {key: 'description', label: 'Description'}
  ]

  readonly actions: TableAction[] = [
    { id: 'view', label: '' },
    { id: 'update', label: '' },
    { id: 'delete', label: '' }
  ]

  constructor(private service: RoleService, private router: Router) {
    this.roles = []
  }

  ngOnInit(): void {
    this.list();
  }

  list() {
    this.service.list().subscribe(data => {
      this.roles = data
    })
  }

  handleTableAction(event: TableActionEvent<Role>): void {
    if (event.action === 'view') {
      if (event.row.id === undefined) {
        toast.error('Role ID is missing')
        return;
      }

      this.view(event.row.id)
    }
  }

  view(id: number) {
    toast.warning("Esta función aún no ha sido implementada")
  }

  delete(id: number) {
    toast.warning("No implementado")
  }

  update(id: number) {
    toast.warning("No implementado")
  }


}
