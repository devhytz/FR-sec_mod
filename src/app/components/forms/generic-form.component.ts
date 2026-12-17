import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GenericFormData, GenericFormField } from './generic-form.types';

@Component({
  selector: 'app-generic-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './generic-form.component.html',
  styleUrl: './generic-form.component.scss',
})
export class GenericFormComponent implements OnChanges {
  @Input() title = 'Form';
  @Input() submitLabel = 'Save';
  @Input() fields: GenericFormField[] = [];
  @Input() initialData: GenericFormData = {};

  @Output() submitted = new EventEmitter<GenericFormData>();
  @Output() cancelled = new EventEmitter<void>();

  formData: GenericFormData = {};

  ngOnChanges(): void {
    this.formData = {};
    for (const field of this.fields) {
      this.formData[field.name] =
        this.initialData[field.name] ?? (field.type === 'checkbox' ? false : '');
    }
  }

  submit(): void {
    this.submitted.emit({ ...this.formData });
  }
}
