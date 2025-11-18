import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/models/product.model';
import { ProductServiceService } from 'src/app/services/product-service.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit{
 
  editMode = false;
  id!: number;

  categories: string[] = ['ELETRONICS', 'FASHION' , 'HOME', 'SPORTS' ,'TOYS', 'OTHER'];

  form: FormGroup = this.fb.group({
  name: ['', Validators.required],
description: '',
price: 0,
stockQuantity: 0,
catagory: '',
available: true,
releaseDate:'',
rating: 0,
imageUrls:''



  });

  constructor(
    private fb: FormBuilder,
    private service: ProductServiceService,
    private route: ActivatedRoute,
    private router: Router,
  ) { }

  ngOnInit(): void{
    const paramId = this.route.snapshot.paramMap.get('id');
    if(paramId) {
      this.editMode = true;
      this.id = +paramId;
      this.service.getById(this.id).subscribe(value => {
        this.form.patchValue({
          ...value, 
          imageUrls: value.imageUrls?.join(', ')
         
        });
      });

  }
  }

  save() {
    const formValue = this.form.value;

    const product: Product = {
      name: formValue.name || '',
      description: formValue.description || '',
      price: formValue.price || 0,
      stockQuantity: formValue.stockQuantity || 0,
      category: formValue.catagory || '',
      available: formValue.available ?? true,
      releaseDate: formValue.rating || 0,
      imageUrls: formValue.imageUrls? formValue.imageUrls.split(',').map((url:string) => url.trim())
    :  []
    };
    if (this.editMode) {
      product.id = this.id;
      this.service.update(this.id, product).subscribe(() => this.router.navigate(['/']));
    }else {
      this.service.create(product).subscribe(() => this.router.navigate(['/']));
    }
  }



}
