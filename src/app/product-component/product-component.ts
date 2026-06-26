import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-component',
  imports: [],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent implements OnInit {

  product: any;

  activateRoute = inject(ActivatedRoute)

  products = [
    { id: 101, name: 'Product A', price: 100 },
    { id: 102, name: 'Product B', price: 200 },
    { id: 3, name: 'Product C', price: 300 }
  ];
  ngOnInit(){
    const id = Number(this.activateRoute.snapshot.paramMap.get('id'));
    //console.log('Product ID:', id);
    this.product = this.products.find(product => product.id === id);
  }
}
