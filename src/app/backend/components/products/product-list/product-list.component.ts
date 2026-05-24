import { Component } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
  productsList: any[] = []; // This should be populated with actual product data

  constructor() {
    // Initialize productsList with some data or fetch from a service
    this.productsList = [
      { id: 1, name: 'Product 1', price: 100 },
      { id: 2, name: 'Product 2', price: 200 },
      // Add more products as needed
    ];
  }
}
