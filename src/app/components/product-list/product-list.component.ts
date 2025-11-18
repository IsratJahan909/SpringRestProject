import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/product.model';
import { ProductServiceService } from 'src/app/services/product-service.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit{
  products: Product[] = [];

  constructor(
    private service: ProductServiceService, 
    private router: Router) {}


  ngOnInit()  {
    this.loadProducts();
  }

  loadProducts(): void {
    this.service.getALL().subscribe(data => this.products = data);
  }

  deleteProduct(id: number){
    if (confirm('Are you sure you want to delete this product?')) {
    this.service.delete(id).subscribe( () => this.loadProducts())
    }
        
  }
  }

  // editProduct(id: number): void {
  //   this.router.navigate(['/edit', id]);
  // }

  // viewProduct(id: number): void {
  //   this.router.navigate(['/view', id]);
  // }

  


