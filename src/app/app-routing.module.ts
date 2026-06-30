import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home-dashboard/home.component';
import { UsersComponent } from './components/users-dashboard/users.component';
import { ProductsComponent } from './components/products-dashboard/products.component';
import { FairsComponent } from './components/fairs-dashboard/fairs.component';
import { ProductFormComponent } from './components/products-dashboard/product-form/product-form.component';
import { ProductComponent } from './components/products-dashboard/product/product.component';
import { UserFormComponent } from './components/users-dashboard/user-form/user-form.component';
import { UserDetailsComponent } from './components/users-dashboard/user-details/user-details.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { FairDetailsComponent } from './components/fairs-dashboard/fair-details/fair-details.component';



//base_url==http://localhost:4200/
const routes: Routes = [

  {
  path:'home',//http://localhost:4200/home
  component:HomeComponent
},
{
  path:'',//http://localhost:4200
  redirectTo:'home',
  pathMatch:'full'
},
{
  path:'users',//base_url/users
  component:UsersComponent,
  children:[
  {
  path:'addUser',//base_url/users >> ADD_MODE
  component:UserFormComponent
},
{
  path:':userId',//base_url/users/userId
  component:UserDetailsComponent
},
{
  path:':userId/edit',//base_url/users/123>>EDIT_MODE
  component:UserFormComponent
},

  ]
},

{
  path:'products',//base_url/products
  component:ProductsComponent,
  children:[
    {
  path:'addproduct',//base_url/products/addProduct
  component:ProductFormComponent

},

{
  path:':productId',//base_url/products/123
  component:ProductComponent

},
{
  path:':productId/edit',//base_url/products
  component:ProductFormComponent

},

  ]

},

{
  path:'fairs',//base_url/fairs
  component:FairsComponent,
  children:[
    {
    path:':fairId',
    component:FairDetailsComponent
    }
  ]
},
{
  path:'page-not-found',
  component:PageNotFoundComponent
},
{
  path:'**',
  redirectTo:'page-not-found'
}



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]

})

export class AppRoutingModule { }
