import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit {
  cartItems: any[] = [];
  subtotal: number = 0;
  tax: number = 0;
  total: number = 0;

  checkoutForm = {
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  };

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cartService.getCart().subscribe(items => {
      this.cartItems = items;
      this.subtotal = this.cartService.getCartTotal();
      this.tax = this.subtotal * 0.1;
      this.total = this.subtotal + this.tax;
    });

    if (this.cartItems.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  onSubmit() {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const orderNumber = this.cartService.createOrder(this.checkoutForm);
    alert(`Order placed successfully! Your order number is: ${orderNumber}`);
    this.router.navigate(['/order-tracking', orderNumber]);
  }
}

