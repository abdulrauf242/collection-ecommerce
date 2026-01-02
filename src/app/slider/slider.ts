import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart.service';

declare var Swiper: any;

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})
export class Slider implements AfterViewInit {
  products = [
    { id: 1, name: 'Dark florish onepiece', price: 95.00, image: 'assets/images/product-item-1.jpg' },
    { id: 2, name: 'Baggy Shirt', price: 55.00, image: 'assets/images/product-item-2.jpg' },
    { id: 3, name: 'Cotton off-white shirt', price: 65.00, image: 'assets/images/product-item-3.jpg' },
    { id: 4, name: 'Crop sweater', price: 50.00, image: 'assets/images/product-item-4.jpg' },
    { id: 10, name: 'Crop sweater', price: 70.00, image: 'assets/images/product-item-10.jpg' }
  ];

  constructor(private cartService: CartService) {}

  ngAfterViewInit() {
    // Ensure all images are visible
    setTimeout(() => {
      const images = document.querySelectorAll('img');
      images.forEach((img: HTMLImageElement) => {
        img.style.opacity = '1';
        img.classList.add('loaded');
        // Set consistent image dimensions - show full image
        if (img.closest('.swiper-slide')) {
          img.style.width = '100%';
          img.style.height = 'auto';
          img.style.objectFit = 'contain';
          img.style.objectPosition = 'center';
        }
        // Handle image load errors
        if (!img.complete) {
          img.addEventListener('error', () => {
            console.error('Failed to load image:', img.src);
          });
        }
      });

      // Initialize Swiper instances
      this.initSwipers();
    }, 200);
  }

  initSwipers() {
    if (typeof Swiper === 'undefined') {
      console.warn('Swiper library not loaded');
      return;
    }

    // Main Banner Swiper
    const mainSwiperEl = document.querySelector('.main-swiper');
    if (mainSwiperEl) {
      const mainSwiperContainer = mainSwiperEl.closest('.row');
      const nextArrow = mainSwiperContainer?.querySelector('.icon-arrow-right');
      const prevArrow = mainSwiperContainer?.querySelector('.icon-arrow-left');
      
      new Swiper('.main-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
        pagination: {
          el: mainSwiperEl.querySelector('.swiper-pagination'),
          clickable: true,
        },
        navigation: nextArrow && prevArrow ? {
          nextEl: nextArrow,
          prevEl: prevArrow,
        } : undefined,
        breakpoints: {
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          }
        }
      });
    }

    // Product Swipers - Initialize each one separately
    const productSections = document.querySelectorAll('.product-carousel');
    productSections.forEach((section: any) => {
      const swiperEl = section.querySelector('.product-swiper');
      if (swiperEl) {
        const nextArrow = section.querySelector('.icon-arrow-right');
        const prevArrow = section.querySelector('.icon-arrow-left');
        const pagination = swiperEl.querySelector('.swiper-pagination');
        
        new Swiper(swiperEl, {
          slidesPerView: 1,
          spaceBetween: 20,
          loop: true,
          autoplay: {
            delay: 4000,
            disableOnInteraction: false,
          },
          pagination: pagination ? {
            el: pagination,
            clickable: true,
          } : undefined,
          navigation: nextArrow && prevArrow ? {
            nextEl: nextArrow,
            prevEl: prevArrow,
          } : undefined,
          breakpoints: {
            576: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            }
          }
        });
      }
    });

    // Testimonial Swiper
    const testimonialSwiper = document.querySelector('.testimonial-swiper');
    if (testimonialSwiper) {
      new Swiper('.testimonial-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
          delay: 5000,
        },
        pagination: {
          el: '.testimonial-swiper-pagination',
          clickable: true,
        },
        breakpoints: {
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          }
        }
      });
    }
  }

  addToCart(product: any) {
    this.cartService.addToCart({...product, category: 'General'});
  }

  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }
}
