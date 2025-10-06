import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioInicio } from './formulario-inicio';

describe('FormularioInicio', () => {
  let component: FormularioInicio;
  let fixture: ComponentFixture<FormularioInicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioInicio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioInicio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
