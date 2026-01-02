import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  items: Array<{
    id: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: Date;
  shippingDate?: Date;
  deliveryDate?: Date;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  stock: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private ordersSubject = new BehaviorSubject<Order[]>([]);
  public orders$ = this.ordersSubject.asObservable();

  private productsSubject = new BehaviorSubject<Product[]>([]);
  public products$ = this.productsSubject.asObservable();

  constructor() {
    this.loadOrders();
    this.loadProducts();
  }

  // Orders
  getOrders(): Observable<Order[]> {
    return this.orders$;
  }

  addOrder(order: Order) {
    const orders = this.ordersSubject.value;
    orders.push(order);
    this.ordersSubject.next(orders);
    this.saveOrders();
  }

  updateOrderStatus(orderId: string, status: Order['status']) {
    const orders = this.ordersSubject.value;
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      if (status === 'shipped') {
        order.shippingDate = new Date();
      } else if (status === 'delivered') {
        order.deliveryDate = new Date();
      }
      this.ordersSubject.next(orders);
      this.saveOrders();
    }
  }

  deleteOrder(orderId: string) {
    const orders = this.ordersSubject.value.filter(o => o.id !== orderId);
    this.ordersSubject.next(orders);
    this.saveOrders();
  }

  // Products
  getProducts(): Observable<Product[]> {
    return this.products$;
  }

  addProduct(product: Product) {
    const products = this.productsSubject.value;
    products.push(product);
    this.productsSubject.next(products);
    this.saveProducts();
  }

  updateProduct(product: Product) {
    const products = this.productsSubject.value;
    const index = products.findIndex(p => p.id === product.id);
    if (index !== -1) {
      products[index] = product;
      this.productsSubject.next(products);
      this.saveProducts();
    }
  }

  deleteProduct(productId: number) {
    const products = this.productsSubject.value.filter(p => p.id !== productId);
    this.productsSubject.next(products);
    this.saveProducts();
  }

  // LocalStorage
  private loadOrders() {
    const saved = localStorage.getItem('admin_orders');
    if (saved) {
      const orders = JSON.parse(saved).map((o: any) => ({
        ...o,
        orderDate: new Date(o.orderDate),
        shippingDate: o.shippingDate ? new Date(o.shippingDate) : undefined,
        deliveryDate: o.deliveryDate ? new Date(o.deliveryDate) : undefined
      }));
      this.ordersSubject.next(orders);
    }
  }

  private saveOrders() {
    localStorage.setItem('admin_orders', JSON.stringify(this.ordersSubject.value));
  }

  private loadProducts() {
    const saved = localStorage.getItem('admin_products');
    if (saved) {
      this.productsSubject.next(JSON.parse(saved));
    } else {
      // Initialize with default products
      const defaultProducts: Product[] = [
        { id: 1, name: 'Dark florish onepiece', price: 95.00, image: 'assets/images/product-item-1.jpg', category: 'Dresses', stock: 10 },
        { id: 2, name: 'Baggy Shirt', price: 55.00, image: 'assets/images/product-item-2.jpg', category: 'Shirts', stock: 15 },
        { id: 3, name: 'Cotton off-white shirt', price: 65.00, image: 'assets/images/product-item-3.jpg', category: 'Shirts', stock: 20 },
        { id: 4, name: 'Crop sweater', price: 50.00, image: 'assets/images/product-item-4.jpg', category: 'Sweaters', stock: 12 }
      ];
      this.productsSubject.next(defaultProducts);
      this.saveProducts();
    }
  }

  private saveProducts() {
    localStorage.setItem('admin_products', JSON.stringify(this.productsSubject.value));
  }
}

