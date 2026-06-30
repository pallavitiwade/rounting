import { Injectable } from '@angular/core';
import { Iproduct, Ires } from '../models/products';
import { of } from 'rxjs/internal/observable/of';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {
  productsArr:Array<Iproduct> = [
  {
    pname: 'Samsung M31',
    pid: '123',
    pstatus: 'In-Progress',
    canReturn: 1
  },
  {
    pname: 'Samsung TV',
    pid: '124',
    pstatus: 'Dispatched',
    canReturn: 1
  },
  {
    pname: 'iPhone 15',
    pid: '125',
    pstatus: 'Delivered',
    canReturn: 0
  },
  {
    pname: 'OnePlus 12',
    pid: '126',
    pstatus: 'In-Progress',
    canReturn: 1
  }
];


  constructor() { }

fetchProducts():Observable<Iproduct[]>{
  return of(this.productsArr)
}
fetchProductsById(id:string):Observable<Iproduct>{
  console.log(this.productsArr)
  console.log(id)
  let productObj=this.productsArr.find(p => p.pid.toString() === id)!
  console.log(productObj)
  return of(productObj)

}
createProduct(product:Iproduct):Observable<Ires<Iproduct>>{
  this.productsArr.push(product)

  return of({
    msg:`The new product with id ${product.pname} is creted succesfully !!!`,
    data:product
  })

}

updateProduct(product:Iproduct):Observable<Ires<Iproduct>>{
  let getIndex=this.productsArr.findIndex(p=>p.pid === product.pid)
  // let success=Math.random() > .5 ? true:false
  this.productsArr[getIndex]=product
  return of({
    msg:`The new product with id ${product.pid} is updated succesfully !!!`,
    data:product
  })


}

removeProduct(id:string):Observable<Ires<Iproduct>>{
  let getIndex=this.productsArr.findIndex(p=>p.pid === id)
  let product=this.productsArr.splice(getIndex,1)
  return of({
      msg:`The new product with id ${product[0].pid} is Removed succesfully !!!`,
    data:product[0]
  })


}


}
