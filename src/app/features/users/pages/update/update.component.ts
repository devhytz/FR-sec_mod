import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toast } from 'ngx-sonner';
import { GenericFormComponent } from '../../../../components/forms/generic-form.component';
import {
  GenericFormData,
  GenericFormField,
} from '../../../../components/forms/generic-form.types';
import { UserService } from '../../service/user.service';

@Component({
  selector: 'app-update',
  imports: [GenericFormComponent],
  templateUrl: './update.component.html',
  styleUrl: './update.component.scss',
})
export class UpdateComponent {
  readonly initialData: GenericFormData;

  readonly fields: GenericFormField[] = [
    { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'Enter name' },
    { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Enter email' },
    { name: 'twoFactorEnabled', label: 'Enable two-factor authentication', type: 'checkbox' },
  ];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly service: UserService,
  ) {
    const state = this.router.getCurrentNavigation()?.extras.state;
    const name = state?.['name'];
    const email = state?.['email'];

    this.initialData = {
      ...(typeof name === 'string' ? { name } : {}),
      ...(typeof email === 'string' ? { email } : {}),
      twoFactorEnabled: state?.['twoFactorEnabled'] === true,
    };
  }

  cancel(): void {
    void this.router.navigate(['/users/list']);
  }

  update(formData: GenericFormData): void {
    const name = formData['name']
    const email = formData['email']
    const id = Number(this.route.snapshot.paramMap.get('id'))

    if (!Number.isInteger(id) || id <= 0) {
      toast.error('User ID is missing or invalid')
      return
    }

    if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.trim()) {
      toast.error('Please enter a name and a valid email address')
      return
    }

    this.service.update({
      id,
      name: name.trim(),
      email: email.trim(),
      twoFactorEnabled: formData['twoFactorEnabled'] === true,
    }).subscribe({
      next: () => {
        toast.success('User updated successfully')
        this.cancel()
      },
      error: (error) => {
        toast.error('Failed to update user')
        console.error(error)
      }
    })
  }
}
