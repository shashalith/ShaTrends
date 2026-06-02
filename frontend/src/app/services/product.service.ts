import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Men\'s Kurta',
      price: 1999,
      image: 'assets/images/kurta.svg',
      relatedImages: [
        'assets/images/kurta.svg',
        'assets/images/kurta.svg',
        'assets/images/kurta.svg'
      ],
      category: "Kurta, pajama",
      description: 'Comfortable kurta for men with traditional design.',
      rating: 4.7,
      reviews: 156,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['White', 'Cream', 'Blue'],
      stock: 75
    },
    {
      id: 2,
      name: 'Men\'s Suit',
      price: 8999,
      image: 'assets/images/suit.svg',
      relatedImages: [
        'assets/images/suit.svg',
        'assets/images/suit.svg',
        'assets/images/suit.svg'
      ],
      category: "Formal Wear",
      description: 'Premium suit for special occasions and business meetings.',
      rating: 4.8,
      reviews: 234,
      sizes: ['38', '40', '42', '44', '46'],
      colors: ['Black', 'Navy', 'Gray'],
      stock: 85
    },
    {
      id: 3,
      name: 'Men\'s T-Shirt',
      price: 799,
      image: 'assets/images/tshirt.svg',
      relatedImages: [
        'assets/images/tshirt.svg',
        'assets/images/tshirt.svg',
        'assets/images/tshirt.svg'
      ],
      category: "Casual Wear",
      description: 'Comfortable cotton t-shirt for casual everyday wear.',
      rating: 4.4,
      reviews: 67,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: ['White', 'Black', 'Blue', 'Gray'],
      stock: 80
    },
    {
      id: 4,
      name: 'Men\'s Jeans',
      price: 1799,
      image: 'assets/images/jeans.svg',
      relatedImages: [
        'assets/images/jeans.svg',
        'assets/images/jeans.svg',
        'assets/images/jeans.svg'
      ],
      category: "Casual Wear",
      description: 'Stylish jeans for all occasions with perfect fit.',
      rating: 4.7,
      reviews: 345,
      sizes: ['28', '30', '32', '34', '36'],
      colors: ['Blue', 'Black', 'Gray'],
      stock: 150
    },
    {
      id: 5,
      name: 'Women\'s Saree',
      price: 4499,
      image: 'assets/images/saree.svg',
      relatedImages: [
        'assets/images/saree.svg',
        'assets/images/saree.svg',
        'assets/images/saree.svg'
      ],
      category: "Saree",
      description: 'Traditional saree with elegant design for all occasions.',
      rating: 4.9,
      reviews: 312,
      sizes: ['Free Size'],
      colors: ['Silk', 'Cotton', 'Chiffon'],
      stock: 60
    },
    {
      id: 6,
      name: 'Women\'s Formal Dress',
      price: 5999,
      image: 'assets/images/formal-wear.svg',
      relatedImages: [
        'assets/images/formal-wear.svg',
        'assets/images/formal-wear.svg',
        'assets/images/formal-wear.svg'
      ],
      category: "Office Wear",
      description: 'Professional formal dress for office and business.',
      rating: 4.6,
      reviews: 189,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Black', 'Navy', 'Gray'],
      stock: 70
    },
    {
      id: 7,
      name: 'Women\'s Kurti',
      price: 1499,
      image: 'assets/images/kurti.svg',
      relatedImages: [
        'assets/images/kurti.svg',
        'assets/images/kurti.svg',
        'assets/images/kurti.svg'
      ],
      category: "Kurtis",
      description: 'Stylish kurti for everyday wear with beautiful embroidery.',
      rating: 4.5,
      reviews: 128,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Pink', 'Blue', 'Green'],
      stock: 45
    },
    {
      id: 8,
      name: 'Women\'s Skirt',
      price: 1199,
      image: 'assets/images/skirt.svg',
      relatedImages: [
        'assets/images/skirt.svg',
        'assets/images/skirt.svg',
        'assets/images/skirt.svg'
      ],
      category: "Skirt",
      description: 'Trendy skirt for modern fashion and style.',
      rating: 4.4,
      reviews: 123,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Blue', 'Red', 'Floral'],
      stock: 55
    },
    {
      id: 9,
      name: 'Men\'s Shoes',
      price: 2999,
      image: 'assets/images/shoes.svg',
      relatedImages: [
        'assets/images/shoes.svg',
        'assets/images/shoes.svg',
        'assets/images/shoes.svg'
      ],
      category: "Casual Wear",
      description: 'Stylish shoes for all occasions.',
      rating: 4.5,
      reviews: 256,
      sizes: ['6', '7', '8', '9', '10'],
      colors: ['Black', 'Brown', 'Tan', 'White'],
      stock: 100
    },
    {
      id: 10,
      name: 'Women\'s Sneakers',
      price: 2499,
      image: 'assets/images/sneakers.svg',
      relatedImages: [
        'assets/images/sneakers.svg',
        'assets/images/sneakers.svg',
        'assets/images/sneakers.svg'
      ],
      category: "Casual Wear",
      description: 'Comfortable sneakers for everyday wear and sports.',
      rating: 4.4,
      reviews: 312,
      sizes: ['6', '7', '8', '9', '10'],
      colors: ['White', 'Black', 'Red', 'Blue'],
      stock: 120
    },
    {
      id: 11,
      name: 'Men\'s Watch',
      price: 7999,
      image: 'assets/images/watch.svg',
      relatedImages: [
        'assets/images/watch.svg',
        'assets/images/watch.svg',
        'assets/images/watch.svg'
      ],
      category: "Party Wear",
      description: 'Elegant watch for timekeeping and style.',
      rating: 4.7,
      reviews: 345,
      sizes: ['One Size'],
      colors: ['Gold', 'Silver', 'Rose Gold', 'Black'],
      stock: 45
    },
    {
      id: 12,
      name: 'Women\'s Handbag',
      price: 3499,
      image: 'assets/images/handbag.svg',
      relatedImages: [
        'assets/images/handbag.svg',
        'assets/images/handbag.svg',
        'assets/images/handbag.svg'
      ],
      category: "Party Wear",
      description: 'Fashionable handbag for style and utility.',
      rating: 4.6,
      reviews: 267,
      sizes: ['One Size'],
      colors: ['Black', 'Brown', 'Red', 'Blue'],
      stock: 65
    },
    {
      id: 13,
      name: 'Men\'s Jacket',
      price: 3499,
      image: 'assets/images/jacket.svg',
      relatedImages: [
        'assets/images/jacket.svg',
        'assets/images/jacket.svg',
        'assets/images/jacket.svg'
      ],
      category: "Jacket",
      description: 'Stylish jacket for all seasons and occasions.',
      rating: 4.5,
      reviews: 189,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Brown', 'Navy', 'Leather'],
      stock: 55
    },
    {
      id: 14,
      name: 'Women\'s Coat',
      price: 5999,
      image: 'assets/images/coat.svg',
      relatedImages: [
        'assets/images/coat.svg',
        'assets/images/coat.svg',
        'assets/images/coat.svg'
      ],
      category: "Coat",
      description: 'Elegant coat for formal occasions and winter.',
      rating: 4.6,
      reviews: 145,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Gray', 'Beige', 'Camel'],
      stock: 40
    },
    {
      id: 15,
      name: 'Men\'s Sherwani',
      price: 5999,
      image: 'assets/images/sherwani.svg',
      relatedImages: [
        'assets/images/sherwani.svg',
        'assets/images/sherwani.svg',
        'assets/images/sherwani.svg'
      ],
      category: "Sherwani",
      description: 'Elegant sherwani for weddings and special occasions.',
      rating: 4.8,
      reviews: 234,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Maroon', 'Navy', 'Gold'],
      stock: 50
    },
    {
      id: 16,
      name: 'Women\'s Lehenga',
      price: 5999,
      image: 'assets/images/lehenga.svg',
      relatedImages: [
        'assets/images/lehenga.svg',
        'assets/images/lehenga.svg',
        'assets/images/lehenga.svg'
      ],
      category: "Lehenga choli",
      description: 'Beautiful lehenga for weddings and festivals with heavy embroidery.',
      rating: 4.7,
      reviews: 156,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Red', 'Pink', 'Gold'],
      stock: 95
    },
    {
      id: 17,
      name: 'Men\'s Joggers',
      price: 1199,
      image: 'assets/images/joggers.svg',
      relatedImages: [
        'assets/images/joggers.svg',
        'assets/images/joggers.svg',
        'assets/images/joggers.svg'
      ],
      category: "Joggers",
      description: 'Comfortable joggers for active lifestyle.',
      rating: 4.4,
      reviews: 89,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Gray', 'Navy'],
      stock: 65
    },
    {
      id: 18,
      name: 'Women\'s Shorts',
      price: 899,
      image: 'assets/images/shorts.svg',
      relatedImages: [
        'assets/images/shorts.svg',
        'assets/images/shorts.svg',
        'assets/images/shorts.svg'
      ],
      category: "Shorts, Boxer",
      description: 'Cool shorts for summer days and casual wear.',
      rating: 4.3,
      reviews: 56,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Blue', 'Black', 'Khaki'],
      stock: 45
    },
    {
      id: 19,
      name: 'Men\'s Dhoti',
      price: 1999,
      image: 'assets/images/dhoti.svg',
      relatedImages: [
        'assets/images/dhoti.svg',
        'assets/images/dhoti.svg',
        'assets/images/dhoti.svg'
      ],
      category: "Dhoti",
      description: 'Traditional dhoti for ethnic occasions and ceremonies.',
      rating: 4.6,
      reviews: 145,
      sizes: ['Free Size'],
      colors: ['White', 'Cream', 'Yellow'],
      stock: 60
    },
    {
      id: 20,
      name: 'Women\'s Bandhani Saree',
      price: 4999,
      image: 'assets/images/bandhani.svg',
      relatedImages: [
        'assets/images/bandhani.svg',
        'assets/images/bandhani.svg',
        'assets/images/bandhani.svg'
      ],
      category: "Bandhani",
      description: 'Beautiful bandhani print saree for traditional occasions.',
      rating: 4.7,
      reviews: 178,
      sizes: ['Free Size'],
      colors: ['Red', 'Yellow', 'Green', 'Blue'],
      stock: 45
    }
  ];

  constructor() { }

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(p => p.category))];
  }
}
