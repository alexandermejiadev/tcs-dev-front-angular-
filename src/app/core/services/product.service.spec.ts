import { TestBed } from '@angular/core/testing';

import { ProductService } from './product.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Product } from '../models/products.model';
import { environment } from '../../../environments/environment';


describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  const dummyProduct: Product = {
    id: 'trj-crd',
    name: 'Tarjeta Visa',
    description: 'Descripción válida',
    logo: 'logo.jpg',
    date_release: '2023-01-01',
    date_revision: '2024-01-01'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getProducts return list', () => {
    service.getProducts().subscribe(res => expect(res.length).toBe(1));
    const req = httpMock.expectOne(`${environment.apiUrl}/products`);
    req.flush({ data: [dummyProduct] });
  });

  it('createProduct return data', () => {
    service.createProduct(dummyProduct).subscribe(res => expect(res).toEqual(dummyProduct));
    const req = httpMock.expectOne(`${environment.apiUrl}/products`);
    req.flush({ message: 'OK', data: dummyProduct });
  });

  it('verifyId return true', () => {
    service.verifyId('123').subscribe(res => expect(res).toBe(true));
    const req = httpMock.expectOne(`${environment.apiUrl}/products/verification/123`);
    req.flush(true);
  });

  it('deleteProduct return string', () => {
    service.deleteProduct('123').subscribe(res => expect(res).toBeTruthy());
    const req = httpMock.expectOne(`${environment.apiUrl}/products/123`);
    req.flush('Deleted');
  });


  it('should handle errors correctly', () => {
    service.getProducts().subscribe({
      next: () => fail('Should have failed with an error'),
      error: (error) => {
        expect(error).toBeTruthy();
      }
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/products`);
    req.flush('Something went wrong', { status: 500, statusText: 'Server Error' });
  });
});