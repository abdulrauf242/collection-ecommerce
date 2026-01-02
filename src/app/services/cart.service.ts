import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  total: number;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: Date;
  trackingNumber?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  private orders: Order[] = [];
  private ordersSubject = new BehaviorSubject<Order[]>([]);

  constructor() {
    this.loadCartFromStorage();
    this.loadOrdersFromStorage();
  }

  // Cart Methods
  getCart(): Observable<CartItem[]> {
    return this.cartSubject.asObservable();
  }

  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  getCartCount(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  getCartTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  addToCart(product: any): void {
    const existingItem = this.cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cartItems.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity: 1
      });
    }
    
    this.updateCart();
  }

  removeFromCart(productId: number): void {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
    this.updateCart();
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.cartItems.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.updateCart();
      }
    }
  }

  clearCart(): void {
    this.cartItems = [];
    this.updateCart();
  }

  private updateCart(): void {
    this.cartSubject.next([...this.cartItems]);
    this.saveCartToStorage();
  }

  private saveCartToStorage(): void {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  private loadCartFromStorage(): void {
    const stored = localStorage.getItem('cart');
    if (stored) {
      this.cartItems = JSON.parse(stored);
      this.cartSubject.next([...this.cartItems]);
    }
  }

  // Order Methods
  getOrders(): Observable<Order[]> {
    return this.ordersSubject.asObservable();
  }

  getAllOrders(): Order[] {
    return this.orders;
  }

  createOrder(orderData: any): string {
    const orderNumber = 'ORD-' + Date.now().toString().slice(-8);
    const order: Order = {
      id: Date.now().toString(),
      orderNumber,
      items: [...this.cartItems],
      total: this.getCartTotal(),
      customerName: orderData.name,
      email: orderData.email,
      phone: orderData.phone,
      address: orderData.address,
      city: orderData.city,
      zipCode: orderData.zipCode,
      status: 'pending',
      orderDate: new Date(),
      trackingNumber: 'TRK-' + Date.now().toString().slice(-10)
    };

    this.orders.unshift(order);
    this.updateOrders();
    this.clearCart();
    
    return orderNumber;
  }

  getOrderByNumber(orderNumber: string): Order | undefined {
    return this.orders.find(order => order.orderNumber === orderNumber);
  }

  updateOrderStatus(orderId: string, status: Order['status']): void {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      this.updateOrders();
    }
  }

  private updateOrders(): void {
    this.ordersSubject.next([...this.orders]);
    this.saveOrdersToStorage();
  }

  private saveOrdersToStorage(): void {
    localStorage.setItem('orders', JSON.stringify(this.orders));
  }

  private loadOrdersFromStorage(): void {
    const stored = localStorage.getItem('orders');
    if (stored) {
      this.orders = JSON.parse(stored).map((order: any) => ({
        ...order,
        orderDate: new Date(order.orderDate)
      }));
      this.ordersSubject.next([...this.orders]);
    }
  }
}

