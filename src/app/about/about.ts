import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnimateOnScrollDirective } from '../directives/intersection-observer.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, AnimateOnScrollDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements AfterViewInit {
  ngAfterViewInit() {
    // Ensure all images are visible
    setTimeout(() => {
      const images = document.querySelectorAll('img');
      images.forEach((img: HTMLImageElement) => {
        img.style.opacity = '1';
        img.classList.add('loaded');
      });
    }, 100);
  }
}

