import { Component, HostListener, OnInit } from '@angular/core';
import { Product } from '../../core/models/products.model';
import { ProductService } from '../../core/services/product.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  isLoading = true;
  errorMessage = '';
  searchTerm = '';
  itemsPerPage = 5;
  currentPage = 1;

  // Variables para el Menú Contextual y Modal
  activeMenuId: string | null = null; // ID del producto cuyo menú está abierto
  showDeleteModal = false;
  productToDelete: Product | null = null;

  constructor(
    private productService: ProductService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  // --- Cierra el menú si haces clic fuera (UX Senior) ---
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.actions-cell')) {
      this.activeMenuId = null;
    }
  }

  loadProducts() {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.allProducts = data;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error al cargar productos';
        this.isLoading = false;
      }
    });
  }

  onSearch(term: string) {
    this.searchTerm = term;
    this.currentPage = 1;
    this.applyFilters();
  }

  onItemsPerPageChange(event: any) {
    this.itemsPerPage = Number(event.target.value);
    this.currentPage = 1;
    this.applyFilters();
  }

  applyFilters() {
    let tempProducts = this.allProducts;
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      tempProducts = tempProducts.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
      );
    }
    this.filteredProducts = tempProducts.slice(0, this.itemsPerPage);
  }

  // --- Lógica del Menú Contextual ---
  toggleMenu(id: string, event: Event) {
    event.stopPropagation(); // Evita que el HostListener lo cierre inmediatamente
    if (this.activeMenuId === id) {
      this.activeMenuId = null; // Si ya estaba abierto, lo cierra
    } else {
      this.activeMenuId = id; // Abre el nuevo
    }
  }

  // --- Acciones ---
  editProduct(product: Product) {
    this.router.navigate(['/edit', product.id]);
  }

  confirmDelete(product: Product) {
    this.productToDelete = product;
    this.showDeleteModal = true;
    this.activeMenuId = null; // Cerrar menú
  }

  closeModal() {
    this.showDeleteModal = false;
    this.productToDelete = null;
  }

  deleteProduct() {
    if (!this.productToDelete) return;

    this.productService.deleteProduct(this.productToDelete.id).subscribe({
      next: () => {
        this.allProducts = this.allProducts.filter(p => p.id !== this.productToDelete?.id);
        this.applyFilters();
        this.closeModal();
      },
      error: (err) => {
        console.error(err);
        alert('Error al eliminar el producto');
        this.closeModal();
      }
    });
  }
}
