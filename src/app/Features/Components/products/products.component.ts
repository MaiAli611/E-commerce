import { ProductCardComponent } from './../../../Shared/Components/product-card/product-card.component';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { product } from '../../../Shared/Models/Iproduct';
import { ProductService } from '../../Services/product/product.service';
import { FormsModule } from '@angular/forms';
import { SearchProductPipe } from '../../../Shared/Pipes/searchProduct/search-product-pipe';

@Component({
  selector: 'app-products',
  imports: [ProductCardComponent, SearchProductPipe, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  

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
