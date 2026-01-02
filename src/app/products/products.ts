import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../services/cart.service';
import { AnimateOnScrollDirective } from '../directives/intersection-observer.directive';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink, AnimateOnScrollDirective],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements AfterViewInit {
  constructor(private cartService: CartService) {}

  ngAfterViewInit() {
    // Add image loading handlers with error detection
    setTimeout(() => {
      const images = document.querySelectorAll('img');
      images.forEach((img: HTMLImageElement) => {
        // Check if image is already loaded
        if (img.complete && img.naturalHeight !== 0) {
          img.classList.add('loaded');
        } else {
          // Handle successful load
          img.addEventListener('load', () => {
            img.classList.add('loaded');
            console.log('Image loaded successfully:', img.src);
          });
          // Handle load errors
          img.addEventListener('error', () => {
            console.error('Failed to load image:', img.src);
            img.style.border = '2px solid red';
            img.alt = 'Image not found: ' + img.src;
          });
        }
      });
    }, 100);
  }
  products = [
    {
      id: 1,
      name: 'Dark Florish Onepiece',
      price: 95.00,
      image: 'assets/images/product-item-1.jpg',
      category: 'Dresses'
    },
    {
      id: 2,
      name: 'Baggy Shirt',
      price: 55.00,
      image: 'assets/images/product-item-2.jpg',
      category: 'Shirts'
    },
    {
      id: 3,
      name: 'Cotton Off-White Shirt',
      price: 65.00,
      image: 'assets/images/product-item-3.jpg',
      category: 'Shirts'
    },
    {
      id: 4,
      name: 'Crop Sweater',
      price: 50.00,
      image: 'assets/images/product-item-4.jpg',
      category: 'Sweaters'
    },
    {
      id: 5,
      name: 'Handmade Crop Sweater',
      price: 70.00,
      image: 'assets/images/product-item-5.jpg',
      category: 'Sweaters'
    },
    {
      id: 6,
      name: 'Classic Denim Jacket',
      price: 85.00,
      image: 'assets/images/product-item-6.jpg',
      category: 'Jackets'
    },
    {
      id: 7,
      name: 'Vintage Leather Bag',
      price: 120.00,
      image: 'assets/images/product-item-7.jpg',
      category: 'Accessories'
    },
    {
      id: 8,
      name: 'Designer Sunglasses',
      price: 45.00,
      image: 'assets/images/product-item-8.jpg',
      category: 'Accessories'
    },
    {
      id: 9,
      name: 'Elegant Evening Dress',
      price: 150.00,
      image: 'assets/images/product-item-9.jpg',
      category: 'Dresses'
    },
    {
      id: 10,
      name: 'Casual Summer Dress',
      price: 60.00,
      image: 'assets/images/product-item-10.jpg',
      category: 'Dresses'
    }
  ];

  selectedCategory: string = 'All';

  get filteredProducts() {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  categories = ['All', 'Dresses', 'Shirts', 'Sweaters', 'Jackets', 'Accessories'];

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert(`${product.name} added to cart!`);
  }
}

