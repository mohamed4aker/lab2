import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IProduct } from '../common/interfaces/IProduct';
import { ICategory } from '../common/interfaces/ICategory';

@Component({
  selector: 'app-product',
  imports: [FormsModule, CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  /** Inline fallback shown when a product image fails to load. */
  readonly fallbackImg =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
         <rect width="100%" height="100%" fill="#e9ecef"/>
         <text x="50%" y="50%" font-family="sans-serif" font-size="14"
               fill="#868e96" text-anchor="middle" dominant-baseline="middle">No Image</text>
       </svg>`,
    );

  readonly cartCounter = signal(0);
  readonly searchText = signal('');
  readonly selectedCategory = signal(0); // 0 = All Categories

  readonly categoryList: ICategory[] = [
    { Id: 1, Name: 'Phones' },
    { Id: 2, Name: 'Laptops' },
    { Id: 3, Name: 'Clothing' },
    { Id: 4, Name: 'Shoes' },
  ];

  readonly productList = signal<IProduct[]>([
    {
      Id: 1, Name: 'Mobile', Quantity: 10, Price: 25000, CategoryId: 1,
      Img: 'https://m.media-amazon.com/images/I/615nij1G0FL._AC_SL1500_.jpg',
    },
    {
      Id: 2, Name: 'LapTop', Quantity: 5, Price: 35000, CategoryId: 2,
      Img: 'https://m.media-amazon.com/images/I/712pD3WgCoL._AC_SX300_SY300_QL70_ML2_.jpg',
    },
    {
      Id: 4, Name: 'T-Shirt', Quantity: 50, Price: 40, CategoryId: 3,
      Img: 'https://m.media-amazon.com/images/I/61zLZ1W+esL._AC_SX522_.jpg',
    },
    {
      Id: 5, Name: 'Sneaker', Quantity: 15, Price: 4000, CategoryId: 4,
      Img: 'https://m.media-amazon.com/images/I/61aocnk7QBL._AC_SY695_.jpg',
    },
  ]);

  /** Recomputes only when search text, category, or the product list changes. */
  readonly filteredProducts = computed<IProduct[]>(() => {
    const search = this.searchText().trim().toLowerCase();
    const category = this.selectedCategory();

    return this.productList().filter((product) => {
      const matchesSearch = product.Name.toLowerCase().includes(search);
      const matchesCategory = category === 0 || product.CategoryId === category;
      return matchesSearch && matchesCategory;
    });
  });

  addToCart(product: IProduct): void {
    if (product.Quantity <= 0) return;

    // Immutable update so the computed signal re-evaluates.
    this.productList.update((list) =>
      list.map((p) =>
        p.Id === product.Id ? { ...p, Quantity: p.Quantity - 1 } : p,
      ),
    );
    this.cartCounter.update((count) => count + 1);
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src = this.fallbackImg;
  }
}
