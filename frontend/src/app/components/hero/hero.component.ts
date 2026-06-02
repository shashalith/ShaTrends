import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements OnInit {
  slides = [
    {
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80',
      title: 'Summer Collection 2026',
      subtitle: 'Discover the latest trends and timeless classics',
      cta: 'Shop Now',
      link: '/shop'
    },
    {
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80',
      title: 'New Arrivals',
      subtitle: 'Fresh styles just dropped for the season',
      cta: 'Explore',
      link: '/collections'
    },
    {
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=80',
      title: 'Exclusive Deals',
      subtitle: 'Up to 50% off on selected items',
      cta: 'Shop Sale',
      link: '/shop'
    }
  ];

  currentIndex = 0;
  autoSlideInterval: any;

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentIndex = index;
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  onSlideChange() {
    this.stopAutoSlide();
    this.startAutoSlide();
  }
}
