import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';

import { ProductService } from '../../core/services/product';
import { CategoryService } from '../../core/services/category';
import { CustomerService } from '../../core/services/customer';
import { OrderService } from '../../core/services/order';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  totalProducts = 0;
  totalCategories = 0;
  totalCustomers = 0;
  totalOrders = 0;
  totalRevenue = 0;

  recentCustomers = 0;
  recentOrders = 0;

  // BAR CHART
  barChartLabels = [
    'Products',
    'Categories',
    'Customers',
    'Orders'
  ];

  barChartData = [
    {
      data: [0, 0, 0, 0],
      label: 'Store Analytics'
    }
  ];

  // PIE CHART
  pieChartLabels = [
    'Products',
    'Customers',
    'Orders'
  ];

  pieChartData = [
    {
      data: [0, 0, 0]
    }
  ];

  // LINE CHART
  lineChartLabels = [
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun'
  ];

  lineChartData = [
    {
      data: [12, 19, 7, 15, 22, 30, 18],
      label: 'Weekly Orders'
    }
  ];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private customerService: CustomerService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {

    // PRODUCTS
    this.productService.getAll().subscribe(res => {

      this.totalProducts = res.length;

      this.updateCharts();
    });

    // CATEGORIES
    this.categoryService.getAll().subscribe(res => {

      this.totalCategories = res.length;

      this.updateCharts();
    });

    // CUSTOMERS
    this.customerService.getAll().subscribe(res => {

      this.totalCustomers = res.length;

      this.recentCustomers = Math.floor(res.length / 3);

      this.updateCharts();
    });

    // ORDERS
    this.orderService.getAll().subscribe((res:any[]) => {

      this.totalOrders = res.length;

      this.recentOrders = Math.floor(res.length / 2);

      this.totalRevenue = res.reduce(
        (sum, x) => sum + x.grandTotal,
        0
      );

      this.updateCharts();
    });
  }

  updateCharts() {

    this.barChartData = [
      {
        data: [
          this.totalProducts,
          this.totalCategories,
          this.totalCustomers,
          this.totalOrders
        ],
        label: 'ERP Analytics'
      }
    ];

    this.pieChartData = [
      {
        data: [
          this.totalProducts,
          this.totalCustomers,
          this.totalOrders
        ]
      }
    ];
  }
}