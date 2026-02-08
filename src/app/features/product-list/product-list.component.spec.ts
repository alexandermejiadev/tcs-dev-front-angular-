import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductListComponent } from './product-list.component';
import { ProductService } from '../../core/services/product.service';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { ProductFormComponent } from '../product-form/product-form.component';
import { Product } from '../../core/models/products.model';
import { ActivatedRoute, Router } from '@angular/router';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;
  let productServiceSpy: jasmine.SpyObj<ProductService>;
  let routerSpy: jasmine.SpyObj<Router>;

  // Datos de prueba
  const mockProduct = {
    id: '1', name: 'Test', description: 'Desc', logo: '', date_release: '2022-01-01', date_revision: '2023-01-01'
  };

  beforeEach(async () => {
    const pSpy = jasmine.createSpyObj('ProductService', ['getProducts', 'deleteProduct']);
    const rSpy = jasmine.createSpyObj('Router', ['navigate']); // Router falso

    await TestBed.configureTestingModule({
      imports: [ProductListComponent, FormsModule], // Sin RouterTestingModule
      providers: [
        { provide: ProductService, useValue: pSpy },
        { provide: Router, useValue: rSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({}),      // Simula parámetros de URL vacíos
            queryParams: of({})  // Simula query params vacíos
          }
        }
      ]
    }).compileComponents();

    productServiceSpy = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    // Configuramos respuestas por defecto
    productServiceSpy.getProducts.and.returnValue(of([mockProduct]));
    productServiceSpy.deleteProduct.and.returnValue(of('Deleted'));
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and load products', () => {
    expect(component).toBeTruthy();
    expect(component.allProducts.length).toBe(1);
  });

  it('Debe filtrar la búsqueda', () => {
    component.onSearch('Test');
    expect(component.filteredProducts.length).toBe(1);
    component.onSearch('Nada');
    expect(component.filteredProducts.length).toBe(0);
  });

  it('Debe abrir el modal de confirmación', () => {
    component.confirmDelete(mockProduct as any);
    expect(component.showDeleteModal).toBeTrue();
  });

  it('Debe cerrar el modal', () => {
    component.showDeleteModal = true;
    component.closeModal();
    expect(component.showDeleteModal).toBeFalse();
  });

  it('Debe llamar a deleteProduct y cerrar modal', () => {
    component.confirmDelete(mockProduct as any);
    component.deleteProduct();
    expect(productServiceSpy.deleteProduct).toHaveBeenCalledWith('1');
    expect(component.showDeleteModal).toBeFalse();
  });
});