import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { toast } from 'ngx-sonner';
import { GenericFormComponent } from '../../../../components/forms/generic-form.component';
import {
  GenericFormData,
  GenericFormField,
} from '../../../../components/forms/generic-form.types';
import { UserService } from '../../service/user.service';

@Component({
  selector: 'app-create',
  imports: [GenericFormComponent],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
})
export class CreateComponent {

  readonly fields: GenericFormField[] = [ // Campos que se van a pedir en el formulario de creación
    { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'Enter name' },
    { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Enter email' },
    { name: 'password', label: 'Password', type: 'password', required: true, placeholder: 'Enter password' }
  ]

  constructor(private readonly service: UserService, private readonly router: Router) {}

  cancel(): void {

    void this.router.navigate(['/users/list']) // Si el usuario cancela la operación lo envia al list de users.

  }


  createUser(formData: GenericFormData): void {

    const name = formData['name']
    const email = formData['email']
    const password = formData['password']

    if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.trim() || typeof password !== 'string' || password.length === 0) {
      
      toast.error('Please enter a name, a valid email address, and a password')
      return

    }

    this.service.create({name: name.trim(), email: email.trim(), password}).subscribe({

      next: () => {
        toast.success('User created successfully')
        this.cancel()
      },

      error: (error) => {
        
        toast.error('Failed to create user')
        console.error(error) // para debugs
        
      }

    })
  }

}
