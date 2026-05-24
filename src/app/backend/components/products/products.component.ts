import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  context = 'Products';


  constructor(
    private readonly router: Router
  ) {
  }


  addProduct() {
    // Logic to add a product
  }
  addProductAttribute() {
    this.router.navigate(['admin/product/attributes']);
  }
}
