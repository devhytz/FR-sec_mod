export interface TableColumn<T extends object> {
  key: keyof T;
  label: string;
  format?: (row: T) => string;
}

export interface TableAction {
  id: string;
  label: string;
}

export interface TableActionEvent<T extends object> {
  action: string;
  row: T;
}
