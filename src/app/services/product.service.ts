import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Tênis Runner Pro',
      price: 299.9,
      description: 'Tênis ideal para corridas longas.',
      image: 'https://placehold.co/300x200?text=Tenis',
      category: 'Calçados',
      rating: 4.5,
      stock: 10,
    },
    {
      id: 2,
      name: 'Camiseta Dry Fit',
      price: 89.9,
      description: 'Tecido leve e respirável.',
      image: 'https://placehold.co/300x200?text=Camiseta',
      category: 'Roupas',
      rating: 4.2,
      stock: 25,
    },
    {
      id: 3,
      name: 'Mochila Urban 30L',
      price: 199.9,
      description: 'Mochila resistente para o dia a dia.',
      image: 'https://placehold.co/300x200?text=Mochila',
      category: 'Acessórios',
      rating: 4.8,
      stock: 8,
    },
    {
      id: 4,
      name: 'Boné Aba Curva',
      price: 59.9,
      description: 'Boné estiloso com proteção UV.',
      image: 'https://placehold.co/300x200?text=Bone',
      category: 'Acessórios',
      rating: 4.0,
      stock: 30,
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  getCategories(): string[] {
    return [...new Set(this.products.map((p) => p.category))];
  }
}
