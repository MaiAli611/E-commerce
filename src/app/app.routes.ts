import { Routes } from '@angular/router';
import { HomeComponent } from './Features/Components/home/home.component';
import { CartComponent } from './Features/Components/cart/cart.component';
import { ProductsComponent } from './Features/Components/products/products.component';
import { CategoriesComponent } from './Features/Components/categories/categories.component';
import { BrandsComponent } from './Features/Components/brands/brands.component';
import { LoginComponent } from './Core/Components/Auth/login/login.component';
import { NotFoundComponent } from './Features/Components/not-found/not-found.component';
import { RegisterComponent } from './Core/Components/Auth/register/register.component';
import { authGuard } from './Core/Guards/auth/auth-guard';
import { ForgetpasswordComponent } from './Core/Components/Auth/forgetpassword/forgetpassword.component';
import { ProductdetailesComponent } from './Features/Components/productdetailes/productdetailes.component';
import { ShippingAddressComponent } from './Features/Components/shipping-address/shipping-address.component';
import { AllOrdersComponent } from './Features/Components/all-orders/all-orders.component';
import { BrandDetailsComponent } from './Features/Componants/brand-details/brand-details.component';

export const routes: Routes = [
    {path:'', redirectTo:'home', pathMatch:'full'},
    {path:'home',component:HomeComponent, title:'Home'},
    {path:'ShippingAddress/:id',component:ShippingAddressComponent, title:'ShippingAddress'},
    {path:'allorders',component:AllOrdersComponent, title:'allOrders'},
    {path:'cart' , canActivate:[authGuard],component:CartComponent, title:'Cart'},
    {path:'products',component:ProductsComponent, title:'Products'},
    {path:'productDetailes/:id',component:ProductdetailesComponent, title:'Product Detailes'},
    {path:'brandDetails/:id',component:BrandDetailsComponent, title:'brand Details'},
    {path:'forgetpassword',component:ForgetpasswordComponent, title:'Forget Password'},
    {path:'Categories',component:CategoriesComponent, title:'Categories'},
    {path:'brands',component:BrandsComponent, title:'Brands'},
    {path:'LogIn',component:LoginComponent, title:'LogIn'},
    {path:'Register',component:RegisterComponent, title:'Register'},
    {path:'**',component:NotFoundComponent, title:'NotFound'},
];
