import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductFormComponent } from './product-form.component';
import { ProductService } from '../../core/services/product.service';
import { of } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute, Router } from '@angular/router';

describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;
  let productServiceSpy: jasmine.SpyObj<ProductService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ProductService', ['createProduct', 'updateProduct', 'verifyId', 'getProducts']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']); // Router falso

    await TestBed.configureTestingModule({
      imports: [ProductFormComponent, ReactiveFormsModule, RouterTestingModule],
      providers: [
        { provide: ProductService, useValue: spy },
        { provide: Router, useValue: routerSpy },
        // Mockeamos ActivatedRoute 
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({})
          }
        }
      ]
    }).compileComponents();

    productServiceSpy = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
    productServiceSpy.verifyId.and.returnValue(of(false));
    productServiceSpy.createProduct.and.returnValue(of({} as any));
    productServiceSpy.updateProduct.and.returnValue(of({} as any));
    productServiceSpy.getProducts.and.returnValue(of([]));
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Debe validar campos requeridos inválidos', () => {
    // Marcamos el campo como tocado para disparar la validación visual
    const nameControl = component.productForm.controls['name'];
    nameControl.markAsTouched();

    // Probamos la función auxiliar isInvalid
    expect(component.isInvalid('name')).toBeTrue();
  });

  it('Debe calcular fecha revisión', () => {
    component.productForm.controls['date_release'].setValue('2025-01-01');
    expect(component.productForm.controls['date_revision'].value).toBe('2026-01-01');
  });

  it('Debe llamar a createProduct en modo CREAR', () => {
    component.isEditMode = false;
    // Llenamos form
    component.productForm.patchValue({
      id: 'test-1', name: 'Valid Name', description: 'Valid Description',
      logo: 'img.png', date_release: '2025-01-01', date_revision: '2026-01-01'
    });
    component.onSubmit();
    expect(productServiceSpy.createProduct).toHaveBeenCalled();
  });

  it('Debe llamar a updateProduct en modo EDITAR', () => {
    // Simulamos modo edición manualmente
    component.isEditMode = true;
    component.productForm.patchValue({
      id: 'test-1', name: 'Valid Name', description: 'Valid Description',
      logo: 'img.png', date_release: '2025-01-01', date_revision: '2026-01-01'
    });
    component.onSubmit();
    expect(productServiceSpy.updateProduct).toHaveBeenCalled();
  });

  it('Debe reiniciar el formulario', () => {
    component.productForm.controls['name'].setValue('Texto sucio');
    component.onReset();
    expect(component.productForm.controls['name'].value).toBeNull();
  });
});