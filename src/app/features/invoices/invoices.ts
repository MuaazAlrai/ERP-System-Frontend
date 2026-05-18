import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Invoice } from '../../models/invoice.model';
import { Order } from '../../models/order.model';

import { InvoiceService } from '../../core/services/invoice';
import { OrderService } from '../../core/services/order';

@Component({
  selector: 'app-invoices',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './invoices.html',
  styleUrl: './invoices.css',
})
export class InvoicesComponent implements OnInit {

  invoices: Invoice[] = [];
  orders: Order[] = [];

  selectedOrderId = 0;

  paymentMethod = 'Cash';

  isEdit = false;

  selectedInvoiceId = 0;

  constructor(
    private invoiceService: InvoiceService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadInvoices();
    this.loadOrders();
  }

  loadInvoices() {

    this.invoiceService.getAll().subscribe({
      next: (res:any) => {
        this.invoices = res;
      },
      error: err => console.log(err)
    });
  }

  loadOrders() {

    this.orderService.getAll().subscribe({
      next: (res:any) => {
        this.orders = res;
      },
      error: err => console.log(err)
    });
  }

  saveInvoice() {

  const payload = {
    orderId: this.selectedOrderId
  };

  if(this.isEdit){

    this.invoiceService.update(this.selectedInvoiceId, payload)
      .subscribe(() => {
        this.reset();
        this.loadInvoices();
      });

  } else {

    this.invoiceService.create(payload)
      .subscribe(() => {
        this.reset();
        this.loadInvoices();
      });
  }
}

  editInvoice(item: Invoice) {

    this.selectedInvoiceId = item.id;

    this.selectedOrderId = item.orderId;

    this.isEdit = true;
  }

  deleteInvoice(id:number) {

    if(confirm('Delete Invoice?')){

      this.invoiceService.delete(id)
        .subscribe(() => {
          this.loadInvoices();
        });
    }
  }

  reset() {

    this.selectedInvoiceId = 0;

    this.selectedOrderId = 0;

    this.paymentMethod = 'Cash';

    this.isEdit = false;
  }
}