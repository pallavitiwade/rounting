import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Iproduct } from 'src/app/models/products';
import { ProductServiceService } from 'src/app/services/product-service.service';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { GetConfirmationComponent } from '../../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  productId !: string
  productObj !: Iproduct
  edit!: string
  constructor(
    private _routes: ActivatedRoute,
    private _productService: ProductServiceService,
    private _router: Router,
    private _snackBar: SnackbarService,
    private _matDialog: MatDialog



  ) { }

  ngOnInit(): void {
    this.getProduct()


  }

  getProduct() {
    //     this.productId=this._routes.snapshot.params['productId']
    //         // this.productId=this._routes.snapshot.paramMap.get('productId')!
    // console.log(this.productId)

    this._routes.params.subscribe((param:Params)=> {
      console.log(param)
      this.productId = param['productId']
    
    if (this.productId) {
      this._productService.fetchProductsById(this.productId)
        .subscribe({
          next: data => {
            this.productObj = data

          },error:err=>{
            console.log(err)
          }
        
        })
    }
  
  })
}

  OnRemove() {

    let matConfig = new MatDialogConfig()
    matConfig.width = '400px'
    matConfig.disableClose = true
    matConfig.data = `Are You sure , You Want to remove the Product with Id ${this.productId}?`
    let matRef = this._matDialog.open(GetConfirmationComponent, matConfig)
    matRef.afterClosed().subscribe(res => {
      if (res) {
        this._productService.removeProduct(this.productId)
          .subscribe({
            next: res => {
              console.log(res)
              this._snackBar.openSnackBar(res.msg)

              this._router.navigate(['products'])
            },
            error: err => {
              console.log(err)
            }
          })

      }

    })

  }

  redirectToEdit(){
    this._router.navigate(['edit'],{
      queryParamsHandling:'preserve',
      relativeTo:this._routes
    })
  }

}
