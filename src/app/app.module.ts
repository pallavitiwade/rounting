import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UsersComponent } from './components/users-dashboard/users.component';
import { ProductsComponent } from './components/products-dashboard/products.component';
import { FairsComponent } from './components/fairs-dashboard/fairs.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './components/home-dashboard/home.component';
import { ProductComponent } from './components/products-dashboard/product/product.component';
import { ProductFormComponent } from './components/products-dashboard/product-form/product-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { GetConfirmationComponent } from './components/get-confirmation/get-confirmation.component';
import {MatDialogModule} from '@angular/material/dialog';
import { UserDetailsComponent } from './components/users-dashboard/user-details/user-details.component';
import { UserFormComponent } from './components/users-dashboard/user-form/user-form.component';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { FairCardComponent } from './components/fairs-dashboard/fair-card/fair-card.component';
import { FairDetailsComponent } from './components/fairs-dashboard/fair-details/fair-details.component';
import { AuthComponent } from './components/auth/auth/auth.component';
import { HttpClientModule } from '@angular/common/http'





@NgModule({
  declarations: [
    AppComponent,
    UsersComponent,
    ProductsComponent,
    FairsComponent,
    NavbarComponent,
    HomeComponent,
    ProductComponent,
    ProductFormComponent,
    GetConfirmationComponent,
    UserDetailsComponent,
    UserFormComponent,
    PageNotFoundComponent,
    FairCardComponent,
    FairDetailsComponent,
    AuthComponent,


  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatInputModule,
    MatSnackBarModule,
    MatDialogModule,
    MatCardModule,
    MatChipsModule,
    HttpClientModule


  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
