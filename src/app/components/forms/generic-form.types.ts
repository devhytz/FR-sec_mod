export type GenericFormFieldType = 'text' | 'email' | 'password' | 'checkbox';
export type GenericFormValue = string | boolean;
export type GenericFormData = Record<string, GenericFormValue>;

export interface GenericFormField {
  name: string;
  label: string;
  type: GenericFormFieldType;
  required?: boolean;
  placeholder?: string;
}
