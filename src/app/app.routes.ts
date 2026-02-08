import { Routes } from '@angular/router';
import { ProductListComponent } from './features/product-list/product-list.component';
import { ProductFormComponent } from './features/product-form/product-form.component';

export const routes: Routes = [
    { path: '', redirectTo: 'products', pathMatch: 'full' }, // Redirigir al inicio
    { path: 'products', component: ProductListComponent },
    { path: 'add', component: ProductFormComponent },
    { path: 'edit/:id', component: ProductFormComponent }
];
