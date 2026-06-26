import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products-component',
  imports: [],
  templateUrl: './products-component.html',
  styleUrl: './products-component.css',
})
export class ProductsComponent {
  products = [
    { id:101, name: 'Product A', price: 100},  
    { id:102, name: 'Product B', price: 200},
    { id:103, name: 'Product C', price: 300}
  ]

  router = inject(Router)

  viewDetails(product: any) {
    this.router.navigate(['/product', product.id]);
  }
}
