export interface CustomerOrder {
  id: number;
  orderDate: string;
}

export interface Customer {
  id: number;
  fullName: string;
  phone: string;
  orders: CustomerOrder[];
}