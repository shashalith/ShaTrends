import { Injectable } from '@angular/core';
import { Collection } from '../models/collection';

@Injectable({
  providedIn: 'root'
})
export class CollectionsService {
  private collections: Collection[] = [
    {
      id: 1,
      name: "Men's Ethnic Wear",
      description: "Traditional ethnic wear for men",
      category: "Men's Wear",
      images: [
        'assets/images/kurta.svg',
        'assets/images/kurta.svg',
        'assets/images/kurta.svg',
        'assets/images/kurta.svg'
      ]
    },
    {
      id: 2,
      name: "Men's Formal Wear",
      description: "Professional formal wear for men",
      category: "Men's Wear",
      images: [
        'assets/images/suit.svg',
        'assets/images/suit.svg',
        'assets/images/suit.svg',
        'assets/images/suit.svg'
      ]
    },
    {
      id: 3,
      name: "Men's Casual Wear",
      description: "Casual wear for men",
      category: "Men's Wear",
      images: [
        'assets/images/tshirt.svg',
        'assets/images/tshirt.svg',
        'assets/images/tshirt.svg',
        'assets/images/tshirt.svg'
      ]
    },
    {
      id: 4,
      name: "Men's Western Wear",
      description: "Western wear for men",
      category: "Men's Wear",
      images: [
        'assets/images/jeans.svg',
        'assets/images/jeans.svg',
        'assets/images/jeans.svg',
        'assets/images/jeans.svg'
      ]
    },
    {
      id: 5,
      name: "Women's Ethnic Wear",
      description: "Traditional ethnic wear for women",
      category: "Women's Wear",
      images: [
        'assets/images/saree.svg',
        'assets/images/saree.svg',
        'assets/images/saree.svg',
        'assets/images/saree.svg'
      ]
    },
    {
      id: 6,
      name: "Women's Formal Wear",
      description: "Professional formal wear for women",
      category: "Women's Wear",
      images: [
        'assets/images/formal-wear.svg',
        'assets/images/formal-wear.svg',
        'assets/images/formal-wear.svg',
        'assets/images/formal-wear.svg'
      ]
    },
    {
      id: 7,
      name: "Women's Casual Wear",
      description: "Casual wear for women",
      category: "Women's Wear",
      images: [
        'assets/images/kurti.svg',
        'assets/images/kurti.svg',
        'assets/images/kurti.svg',
        'assets/images/kurti.svg'
      ]
    },
    {
      id: 8,
      name: "Women's Western Wear",
      description: "Western wear for women",
      category: "Women's Wear",
      images: [
        'assets/images/skirt.svg',
        'assets/images/skirt.svg',
        'assets/images/skirt.svg',
        'assets/images/skirt.svg'
      ]
    },
    {
      id: 9,
      name: "Men's Footwear",
      description: "Shoes and footwear for men",
      category: "Men's Wear",
      images: [
        'assets/images/shoes.svg',
        'assets/images/shoes.svg',
        'assets/images/shoes.svg',
        'assets/images/shoes.svg'
      ]
    },
    {
      id: 10,
      name: "Women's Footwear",
      description: "Shoes and footwear for women",
      category: "Women's Wear",
      images: [
        'assets/images/sneakers.svg',
        'assets/images/sneakers.svg',
        'assets/images/sneakers.svg',
        'assets/images/sneakers.svg'
      ]
    },
    {
      id: 11,
      name: "Men's Accessories",
      description: "Accessories for men",
      category: "Men's Wear",
      images: [
        'assets/images/watch.svg',
        'assets/images/watch.svg',
        'assets/images/watch.svg',
        'assets/images/watch.svg'
      ]
    },
    {
      id: 12,
      name: "Women's Accessories",
      description: "Accessories for women",
      category: "Women's Wear",
      images: [
        'assets/images/handbag.svg',
        'assets/images/handbag.svg',
        'assets/images/handbag.svg',
        'assets/images/handbag.svg'
      ]
    },
    {
      id: 13,
      name: "Men's Winter Wear",
      description: "Winter clothing for men",
      category: "Men's Wear",
      images: [
        'assets/images/jacket.svg',
        'assets/images/jacket.svg',
        'assets/images/jacket.svg',
        'assets/images/jacket.svg'
      ]
    },
    {
      id: 14,
      name: "Women's Winter Wear",
      description: "Winter clothing for women",
      category: "Women's Wear",
      images: [
        'assets/images/coat.svg',
        'assets/images/coat.svg',
        'assets/images/coat.svg',
        'assets/images/coat.svg'
      ]
    },
    {
      id: 15,
      name: "Men's Party Wear",
      description: "Party and occasion wear for men",
      category: "Men's Wear",
      images: [
        'assets/images/sherwani.svg',
        'assets/images/sherwani.svg',
        'assets/images/sherwani.svg',
        'assets/images/sherwani.svg'
      ]
    },
    {
      id: 16,
      name: "Women's Party Wear",
      description: "Party and occasion wear for women",
      category: "Women's Wear",
      images: [
        'assets/images/lehenga.svg',
        'assets/images/lehenga.svg',
        'assets/images/lehenga.svg',
        'assets/images/lehenga.svg'
      ]
    },
    {
      id: 17,
      name: "Men's Sportswear",
      description: "Sports and athletic wear for men",
      category: "Men's Wear",
      images: [
        'assets/images/joggers.svg',
        'assets/images/joggers.svg',
        'assets/images/joggers.svg',
        'assets/images/joggers.svg'
      ]
    },
    {
      id: 18,
      name: "Women's Sportswear",
      description: "Sports and athletic wear for women",
      category: "Women's Wear",
      images: [
        'assets/images/shorts.svg',
        'assets/images/shorts.svg',
        'assets/images/shorts.svg',
        'assets/images/shorts.svg'
      ]
    },
    {
      id: 19,
      name: "Men's Traditional",
      description: "Traditional wear for men",
      category: "Men's Wear",
      images: [
        'assets/images/dhoti.svg',
        'assets/images/dhoti.svg',
        'assets/images/dhoti.svg',
        'assets/images/dhoti.svg'
      ]
    },
    {
      id: 20,
      name: "Women's Traditional",
      description: "Traditional wear for women",
      category: "Women's Wear",
      images: [
        'assets/images/bandhani.svg',
        'assets/images/bandhani.svg',
        'assets/images/bandhani.svg',
        'assets/images/bandhani.svg'
      ]
    }
  ];

  constructor() { }

  getCollections(): Collection[] {
    return this.collections;
  }

  getCollectionById(id: number): Collection | undefined {
    return this.collections.find(c => c.id === id);
  }
}
