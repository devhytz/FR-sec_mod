import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { UserService } from '../../service/user.service';

import { UpdateComponent } from './update.component';

describe('UpdateComponent', () => {
  let component: UpdateComponent;
  let fixture: ComponentFixture<UpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateComponent],
      providers: [
        provideRouter([]),
        {
          provide: UserService,
          useValue: { update: () => of({}) },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the generic user update form', () => {
    const formTitle = fixture.nativeElement.querySelector('.generic-form__title');

    expect(formTitle.textContent.trim()).toBe('Update User');
  });
});
