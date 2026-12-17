import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { UserService } from '../../service/user.service';

import { ListComponent } from './list.component';

describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListComponent],
      providers: [
        provideRouter([]),
        {
          provide: UserService,
          useValue: {
            list: () => of([]),
            delete: () => of(undefined),
          },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to the selected user update form', () => {
    const router = TestBed.inject(Router);
    const navigateSpy = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));

    component.handleTableAction({
      action: 'update',
      row: { id: 7, name: 'Test User', email: 'test@example.com' },
    });

    expect(navigateSpy).toHaveBeenCalledWith(['/users/update', 7], {
      state: {
        name: 'Test User',
        email: 'test@example.com',
        twoFactorEnabled: false,
      },
    });
  });
});
