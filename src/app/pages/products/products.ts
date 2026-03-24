import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ProductCardComponent, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService    = inject(CartService);

  products:         Product[] = [];
  filteredProducts: Product[] = [];
  categories:       string[]  = [];
  selectedCategory            = 'Todos';
  searchTerm                  = '';

  ngOnInit() {
    this.products         = this.productService.getProducts();
    this.filteredProducts = this.products;
    this.categories       = ['Todos', ...this.productService.getCategories()];
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    this.applyFilters();
  }

  applyFilters() {
    this.filteredProducts = this.products.filter(p => {
      const matchCategory = this.selectedCategory === 'Todos' || p.category === this.selectedCategory;
      const matchSearch   = p.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });
  }

  onAddToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}