import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Order } from '../../models/order.model';
import { Customer } from '../../models/customer.model';
import { Product } from '../../models/product.model';

import { OrderService } from '../../core/services/order';
import { CustomerService } from '../../core/services/customer';
import { ProductService } from '../../core/services/product';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order.html',
  styleUrl: './order.css'
})
export class OrdersComponent implements OnInit {

  orders: Order[] = [];

  customers: Customer[] = [];

  products: Product[] = [];

  selectedCustomerId = 0;

  selectedProductId = 0;

  quantity = 1;

  price = 0;

  isEdit = false;

  selectedOrderId = 0;

  constructor(
    private orderService: OrderService,
    private customerService: CustomerService,
    private productService: ProductService
  ) {}

  ngOnInit(): void {

    this.loadOrders();

    this.loadCustomers();

    this.loadProducts();
  }

  loadOrders() {

    this.orderService.getAll().subscribe({
      next: (res:any) => {

        this.orders = res;

      },
      error: err => console.log(err)
    });
  }

  loadCustomers() {

    this.customerService.getAll().subscribe({
      next: (res:any) => {

        this.customers = res;

      },
      error: err => console.log(err)
    });
  }

  loadProducts() {

    this.productService.getAll().subscribe({
      next: (res:any) => {

        this.products = res;

      },
      error: err => console.log(err)
    });
  }

  onProductChange() {

    const product = this.products.find(
      x => x.id == this.selectedProductId
    );

    if(product){

      this.price = product.price;
    }
  }

  saveOrder() {

    if(this.selectedCustomerId == 0){

      alert('Select customer');

      return;
    }

    if(this.selectedProductId == 0){

      alert('Select product');

      return;
    }

    const payload = {

      customerId: this.selectedCustomerId,

      items: [

        {
          productId: this.selectedProductId,
          quantity: this.quantity,
          price: this.price
        }

      ]
    };

    // UPDATE
    if(this.isEdit){

      this.orderService.update(this.selectedOrderId, payload)
        .subscribe({

          next: () => {

            alert('Order updated');

            this.reset();

            this.loadOrders();
          },

          error: err => {

            console.log(err);

            alert('Update failed');
          }
        });
    }

    // CREATE
    else {

      this.orderService.create(payload)
        .subscribe({

          next: () => {

            alert('Order created');

            this.reset();

            this.loadOrders();
          },

          error: err => {

            console.log(err);

            alert('Save failed');
          }
        });
    }
  }

  editOrder(item: Order) {

    this.selectedOrderId = item.id;

    this.selectedCustomerId = item.customerId;

    if(item.items.length > 0){

      this.selectedProductId = item.items[0].productId;

      this.quantity = item.items[0].quantity;

      this.price = item.items[0].price;
    }

    this.isEdit = true;
  }

  deleteOrder(id:number) {

    if(confirm('Delete order?')){

      this.orderService.delete(id)
        .subscribe({

          next: () => {

            this.loadOrders();
          },

          error: err => {

            console.log(err);
          }
        });
    }
  }

  reset() {

    this.selectedOrderId = 0;

    this.selectedCustomerId = 0;

    this.selectedProductId = 0;

    this.quantity = 1;

    this.price = 0;

    this.isEdit = false;
  }

  getGrandTotal(order: Order): number {

    let total = 0;

    order.items.forEach(item => {

      total += item.quantity * item.price;
    });

    return total;
  }
}