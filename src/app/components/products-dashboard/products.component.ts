import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/models/products';
import { ProductServiceService } from 'src/app/services/product-service.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
products:Array<Iproduct>=[]
  constructor(
    private _productService:ProductServiceService
  ) { }

  ngOnInit(): void {
    this._productService.fetchProducts()
    .subscribe({
      next:data=>{
        this.products=data
      },
      error:err=>{
        console.log(err)
      }
    })
  }

}
