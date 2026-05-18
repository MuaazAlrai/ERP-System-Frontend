import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Category } from '../../models/category.model';
import { CategoryService } from '../../core/services/category';
import { ProductService } from '../../core/services/product';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class CategoriesComponent implements OnInit {

  categories: Category[] = [];
  allProducts: any[] = [];
  selectedProductId = 0;

  category: Category = {
    id: 0,
    name: '',
    products: []
  };

  isEdit = false;

  constructor(
    private categoryService: CategoryService,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.categoryService.getAll().subscribe(res => {
      this.categories = res;
    });
  }

  loadProducts() {
    this.productService.getAll().subscribe(res => {
      this.allProducts = res;
    });
  }

  addProduct() {
    if (!this.selectedProductId) return;

    const product = this.allProducts.find(
      x => x.id == this.selectedProductId
    );

    if (!product) return;

    const alreadyAdded = this.category.products?.some(
      x => x.id === product.id
    );

    if (alreadyAdded) {
      alert('Product already added');
      return;
    }

    this.category.products?.push(product);
    this.selectedProductId = 0;
  }

  removeProduct(id:number) {
    this.category.products =
      this.category.products?.filter(x => x.id !== id) || [];
  }

  saveCategory() {
    const payload: Category = {
      id: this.category.id,
      name: this.category.name,
      products: this.category.products
    };

    if (this.isEdit) {
      this.categoryService.update(this.category.id, payload)
        .subscribe(() => {
          this.reset();
          this.loadCategories();
        });
    } else {
      this.categoryService.create(payload)
        .subscribe(() => {
          this.reset();
          this.loadCategories();
        });
    }
  }

  editCategory(item: Category) {
    this.category = {
      ...item,
      products: [...(item.products || [])]
    };

    this.isEdit = true;
  }

  deleteCategory(id:number) {
    if (confirm('Delete category?')) {
      this.categoryService.delete(id)
        .subscribe(() => this.loadCategories());
    }
  }

  reset() {
    this.category = {
      id: 0,
      name: '',
      products: []
    };

    this.selectedProductId = 0;
    this.isEdit = false;
  }
}