import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/models/products';
import { ProductServiceService } from 'src/app/services/product-service.service';
import { SnackbarService } from 'src/app/services/snackbar.service';



@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})

export class ProductFormComponent implements OnInit {
productForm !:FormGroup
isEditMode:boolean=false;
productID!:string
productObj !:Iproduct
disableSubBtn:boolean=false


  constructor(
    private _productService:ProductServiceService,
    private _router:Router,
    private _routes:ActivatedRoute,
      private _snackBar:SnackbarService 
    


  ) { }

  ngOnInit(): void {
    this.createProductForm()
    this.patchProductData()
       this.canReturnHandler()

   

  }

canReturnHandler(){
   this._routes.queryParams
    .subscribe(res=>{
      if(res['cr']==0){
        this.productForm.disable()
        this.disableSubBtn=true
      }else{
        this.productForm.enable()
        this.disableSubBtn=false

      }
    })

}


createProductForm(){
  this.productForm=new FormGroup({
    pname:new FormControl(null,[Validators.required]),
    pstatus:new FormControl('In-Progress'),
    canReturn:new FormControl(1),

  })
}

patchProductData(){
 this.productID=this._routes.snapshot.paramMap.get('productId')!
    if(this.productID){
      this.isEditMode=true
      this._productService.fetchProductsById(this.productID)
      .subscribe({
        next:res=>{
          console.log(res)
          this.productForm.patchValue(res)
        }
      })
    }
}



Addproduct(){
  if(this.productForm.invalid){
    this.productForm.markAllAsTouched()
    return
  }else{
  let productObj:Iproduct={...this.productForm.value, pid:Date.now()};
  console.log(productObj)
  this._productService.createProduct(productObj)
  .subscribe({
    next:res=>{
      console.log(res);
      this.productForm.reset()
      this._router.navigate(['products'])
      this._snackBar.openSnackBar(res.msg)
    },
    error:err=>{
      console.log(err);
    }
  })

}
}

onUpdate(){
  if(this.productForm.invalid){
    this.productForm.markAllAsTouched()
  }else{
    let Update_obj:Iproduct={...this.productForm.value, pid:this.productID}
    console.log(Update_obj)
      this._productService.updateProduct(Update_obj)
      .subscribe({
        next:res=>{
          console.log(res)
          this.productForm.reset()
          this.isEditMode=false;
          this._snackBar.openSnackBar(res.msg)
          this._router.navigate(['products'])

        },
        error:err=>{
          console.log(err)
        }

      })

  }

}

}
