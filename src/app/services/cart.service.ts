import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>([]);

  cartItems = computed(() => this.items());
  totalItems = computed(() => this.items().reduce((acc, i) => acc + i.quantity, 0));
  totalPrice = computed(() =>
    this.items().reduce((acc, i) => acc + i.product.price * i.quantity, 0),
  );

  addToCart(product: Product): void {
    const current = this.items();
    const existing = current.find((i) => i.product.id === product.id);

    if (existing) {
      this.items.set(
        current.map((i) => (i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)),
      );
    } else {
      this.items.set([...current, { product, quantity: 1 }]);
    }
  }

  removeFromCart(productId: number): void {
    this.items.set(this.items().filter((i) => i.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    this.items.set(this.items().map((i) => (i.product.id === productId ? { ...i, quantity } : i)));
  }

  clearCart(): void {
    this.items.set([]);
  }
}
