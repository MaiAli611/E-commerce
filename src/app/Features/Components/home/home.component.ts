import { ProductService } from './../../Services/product/product.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { HomeSliderComponent } from "./home-slider/home-slider.component";
import { CategorySliderComponent } from "../../../Shared/Components/category-slider/category-slider.component";
import { product } from '../../../Shared/Models/Iproduct';
import { ProductCardComponent } from "../../../Shared/Components/product-card/product-card.component";
import { SearchProductPipe } from '../../../Shared/Pipes/searchProduct/search-product-pipe';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-home',
  imports: [HomeSliderComponent, CategorySliderComponent, ProductCardComponent, SearchProductPipe, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {

  userSearch:string ="";
  productList:WritableSignal<product[]>=signal<product[]>([]);

  productService:ProductService=inject(ProductService);

ngOnInit(): void {
   this.getAllProducts();

}

getAllProducts(){
this.productService.getAllProducts().subscribe((res)=>{
  this.productList.set(res.data);
  console.log(this.productList());
})
}
}
