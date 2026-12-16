import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  TableAction,
  TableActionEvent,
  TableColumn,
} from './table.types';

@Component({
  selector: 'app-generic-table',
  standalone: true,
  templateUrl: './generic-table.component.html',
  styleUrl: './generic-table.component.scss',
})
export class GenericTableComponent<T extends object> {
  @Input() columns: TableColumn<T>[] = [];
  @Input() rows: T[] = [];
  @Input() actions: TableAction[] = [];
  @Input() caption = 'Data table';
  @Input() emptyMessage = 'No records found.';

  @Output() actionTriggered = new EventEmitter<TableActionEvent<T>>();
}
