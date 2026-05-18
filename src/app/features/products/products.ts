import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../core/services/product';
import { CategoryService } from '../../core/services/category';

import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];
  categories: Category[] = [];

  product: Product = {
    id: 0,
    name: '',
    price: 0,
    stock: 0,
    categoryId: 0
  };

  isEdit = false;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts() {
    this.productService.getAll().subscribe(res => {
      this.products = res;
    });
  }

  loadCategories() {
    this.categoryService.getAll().subscribe(res => {
      this.categories = res;
    });
  }

  saveProduct() {
    const payload = {
      name: this.product.name,
      price: this.product.price,
      stock: this.product.stock,
      categoryId: this.product.categoryId
    };

    if (this.isEdit) {
      this.productService.update(this.product.id, payload as any)
        .subscribe(() => {
          this.resetForm();
          this.loadProducts();
        });
    } else {
      this.productService.create(payload as any)
        .subscribe(() => {
          this.resetForm();
          this.loadProducts();
        });
    }
  }

  editProduct(item: Product) {
    this.product = { ...item };
    this.isEdit = true;
  }

  deleteProduct(id:number) {
    if (confirm('Delete this product?')) {
      this.productService.delete(id)
        .subscribe(() => this.loadProducts());
    }
  }

  resetForm() {
    this.product = {
      id: 0,
      name: '',
      price: 0,
      stock: 0,
      categoryId: 0
    };

    this.isEdit = false;
  }
}