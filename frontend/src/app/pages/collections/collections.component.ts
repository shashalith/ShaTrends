import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CollectionsService } from '../../services/collections.service';
import { Collection } from '../../models/collection';

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collections.component.html',
  styleUrl: './collections.component.css'
})
export class CollectionsComponent implements OnInit {
  collections: Collection[] = [];
  currentImageIndex: { [key: number]: number } = {};

  constructor(private collectionsService: CollectionsService) { }

  ngOnInit() {
    this.collections = this.collectionsService.getCollections();
    // Initialize image indices for each collection
    this.collections.forEach(collection => {
      this.currentImageIndex[collection.id] = 0;
    });
  }

  getCurrentImage(collectionId: number): string {
    const collection = this.collections.find(c => c.id === collectionId);
    if (!collection) return '';
    const index = this.currentImageIndex[collectionId] || 0;
    return collection.images[index];
  }

  goToPreviousImage(collectionId: number) {
    const collection = this.collections.find(c => c.id === collectionId);
    if (!collection) return;
    
    const currentIndex = this.currentImageIndex[collectionId] || 0;
    const newIndex = currentIndex === 0 ? collection.images.length - 1 : currentIndex - 1;
    this.currentImageIndex[collectionId] = newIndex;
  }

  goToNextImage(collectionId: number) {
    const collection = this.collections.find(c => c.id === collectionId);
    if (!collection) return;
    
    const currentIndex = this.currentImageIndex[collectionId] || 0;
    const newIndex = (currentIndex + 1) % collection.images.length;
    this.currentImageIndex[collectionId] = newIndex;
  }

  goToImage(collectionId: number, imageIndex: number) {
    this.currentImageIndex[collectionId] = imageIndex;
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=500&fit=crop';
  }

  trackByCollectionId(index: number, collection: Collection): number {
    return collection.id;
  }
}
