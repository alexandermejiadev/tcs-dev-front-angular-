import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { Product } from '../models/products.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  // URL Base definida en el documento 
  private apiUrl = `${environment.apiUrl}/products`;
  constructor(private http: HttpClient) { }

  /**
   * Listado de productos
   */
  getProducts(): Observable<Product[]> {
    return this.http.get<{ data: Product[] }>(this.apiUrl).pipe(
      map(response => response.data), // Transformamos para devolver solo el array
      catchError(this.handleError)
    );
  }

  /**
   * Agregar producto 
   */
  createProduct(product: Product): Observable<Product> {
    return this.http.post<{ message: string, data: Product }>(this.apiUrl, product).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  /**
   * Actualizar producto
   */
  updateProduct(product: Product): Observable<Product> {
    return this.http.put<{ message: string, data: Product }>(`${this.apiUrl}/${product.id}`, product).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  /**
   * Eliminar producto 
   */
  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Validación de ID 
   */
  verifyId(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/verification/${id}`);
  }

  // Manejo de errores 
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Ocurrió un error desconocido';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Código: ${error.status}\nMensaje: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
