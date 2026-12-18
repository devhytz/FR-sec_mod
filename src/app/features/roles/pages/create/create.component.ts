import { Component } from '@angular/core';
import { GenericFormComponent } from 'src/app/components/forms/generic-form.component';
import { GenericFormData, GenericFormField } from 'src/app/components/forms/generic-form.types';
import { RoleService } from '../../service/role.service';
import { Router } from '@angular/router';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-create',
  imports: [GenericFormComponent],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
})
export class CreateComponent {

  readonly fields: GenericFormField[] = [
    {name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'Enter name'},
    {name: 'description', label: 'Description', type: 'text', required: true, placeholder: 'Enter a description'}
  ]

  // Readonly significa que no se puede cambiar el valor despues de inicializarla
  constructor(private readonly service: RoleService, private readonly router: Router) { }

  cancel(): void {
    void this.router.navigate(['/roles/list'])
  }

  createRole(formData: GenericFormData): void {

    const name = formData['name']
    const description = formData['description']

    // .trim() es para eliminar los espacios en blanco
    if (typeof name !== 'string' || !name.trim() || typeof description !== 'string' || !description.trim()) {
      toast.error('Please enter a name and a description')
      return
    }

    this.service.create({name: name.trim(), description: description.trim()}).subscribe({

      next: () => {
        toast.success('Role created successfully')
        this.cancel()
      },

      error: (error) => {
        toast.error('Failed to create role')
        console.error(error)
      }
    })
  }
}
