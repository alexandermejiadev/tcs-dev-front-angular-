import { Component, OnInit } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { map, Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent implements OnInit {
  productForm!: FormGroup;
  isEditMode = false;
  currentId: string | null = null;
  minDate: string = ''; // Para validar que sea >= hoy

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Calculamos fecha actual para el atributo min del input HTML
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    this.initForm();
    this.checkEditMode();
  }

  // Inicialización del formulario con validaciones 
  initForm() {
    this.productForm = this.fb.group({
      id: [
        '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(10)],
        [this.idValidator()]
      ],
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(100)
        ]
      ],
      description: [
        '',
        [Validators.required, Validators.minLength(10), Validators.maxLength(200)]
      ],
      logo: ['', Validators.required],
      date_release: ['', Validators.required],
      date_revision: ['', Validators.required]
    });

    // Cálculo automático de fecha de revisión (+1 año)
    this.productForm.get('date_release')?.valueChanges.subscribe((value) => {
      if (value) {
        this.updateRevisionDate(value);
      }
    });
  }

  // Lógica para detectar si estamos editando (F5)
  checkEditMode() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.currentId = params['id'];
        // Deshabilitar ID en edición [cite: 39]
        this.productForm.get('id')?.disable();
        this.loadProductData(params['id']);
      }
    });
  }

  loadProductData(id: string) {
    this.productService.getProducts().subscribe(products => {
      const product = products.find(p => p.id === id);
      if (product) {
        // Formatear fechas para los inputs type="date"
        const release = new Date(product.date_release).toISOString().split('T')[0];
        const revision = new Date(product.date_revision).toISOString().split('T')[0];

        this.productForm.patchValue({
          ...product,
          date_release: release,
          date_revision: revision
        });
      }
    });
  }

  idValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (this.isEditMode) return new Observable(observer => observer.next(null));

      return this.productService.verifyId(control.value).pipe(
        map(exists => {
          return exists ? { idExists: true } : null; // Si existe, devuelve error
        })
      );
    };
  }

  // Calcula automáticamente la fecha de revisión 
  updateRevisionDate(releaseDate: string) {
    const date = new Date(releaseDate);
    date.setFullYear(date.getFullYear() + 1);
    const revisionDate = date.toISOString().split('T')[0];
    this.productForm.get('date_revision')?.setValue(revisionDate);
  }

  // Acción del botón Reset 
  onReset() {
    this.productForm.reset();
  }

  // Enviar formulario
  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    // getRawValue() extrae los valores tal cual están en los inputs.
    // Los inputs type="date" devuelven strings "YYYY-MM-DD", lo cual 
    const product = this.productForm.getRawValue();

    // Opcional: Si tuvieras problemas con zonas horarias, aquí podrías forzar el string,
    // pero con type="date" HTML nativo, 'product.date_release' ya es un string válido.

    console.log('Enviando Payload:', product);

    if (this.isEditMode) {
      this.productService.updateProduct(product).subscribe({
        next: () => this.router.navigate(['/products']),
        error: (err) => {
          console.error('Error Backend:', err);
          alert('Error al actualizar: Verifica los datos');
        }
      });
    } else {
      this.productService.createProduct(product).subscribe({
        next: () => this.router.navigate(['/products']),
        error: (err) => {
          console.error('Error Backend:', err);
          alert('Error al crear. Revisa la consola para ver qué validación falló.');
        }
      });
    }
  }

  // Helper para validaciones en HTML
  isInvalid(fieldName: string): boolean {
    const field = this.productForm.get(fieldName);
    return !!(field?.invalid && (field?.dirty || field?.touched));
  }
}
