import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmplyoeeForm } from './emplyoee-form';

describe('EmplyoeeForm', () => {
  let component: EmplyoeeForm;
  let fixture: ComponentFixture<EmplyoeeForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmplyoeeForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmplyoeeForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
