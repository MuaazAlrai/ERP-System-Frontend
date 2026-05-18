import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CustomerService } from '../../core/services/customer';
import { Customer } from '../../models/customer.model';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css'
})
export class CustomersComponent implements OnInit {

  customers: Customer[] = [];

  customer: Customer = {
    id: 0,
    fullName: '',
    phone: '',
    orders: []
  };

  isEdit = false;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {

    this.customerService.getAll().subscribe({
      next:(res:any)=>{
        this.customers = res;
      },
      error:(err)=>{
        console.log(err);
      }
    });

  }

  saveCustomer() {

    const payload = {
      id: this.customer.id,
      fullName: this.customer.fullName,
      phone: this.customer.phone,
      orders: this.customer.orders || []
    };

    if(this.isEdit){

      this.customerService.update(this.customer.id, payload)
      .subscribe({
        next:()=>{
          this.loadCustomers();
          this.reset();
        },
        error:(err)=>{
          console.log(err);
        }
      });

    } else {

      this.customerService.create(payload)
      .subscribe({
        next:()=>{
          this.loadCustomers();
          this.reset();
        },
        error:(err)=>{
          console.log(err);
        }
      });

    }

  }

  editCustomer(item:Customer){

    this.customer = {
      ...item,
      orders: item.orders || []
    };

    this.isEdit = true;
  }

  deleteCustomer(id:number){

    if(confirm('Delete customer?')){

      this.customerService.delete(id)
      .subscribe(()=>{
        this.loadCustomers();
      });

    }

  }

  reset(){

    this.customer = {
      id: 0,
      fullName: '',
      phone: '',
      orders: []
    };

    this.isEdit = false;
  }
}