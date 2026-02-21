import { product } from './../../../Shared/Models/Iproduct';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ProductService } from '../../Services/product/product.service';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../Services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-productdetailes',
  imports: [],
  templateUrl: './productdetailes.component.html',
  styleUrl: './productdetailes.component.scss',
})
export class ProductdetailesComponent implements OnInit {
  cartService:CartService=inject(CartService);
  toastr = inject(ToastrService);

product:WritableSignal<product>=signal<product>({} as product)
 
constructor(private productService:ProductService , private activatedRoute:ActivatedRoute){

}

ngOnInit(): void {

  this.activatedRoute.params.subscribe((data)=>{
    console.log(data['id']);
    this.getSpecificProduct(data['id'])
  })

}

getSpecificProduct(id:string){
this.productService.getSpecificProduct(id).subscribe((res)=>{
  this.product.set(res.data);
  console.log(this.product());
  
})
}

 addProductToCart(productId:string){
    this.cartService.addProductToCart(productId).subscribe((res)=> {

    this.toastr.success(res.message,'',{
      timeOut:2000,
      progressBar:true,
      positionClass:'toast-top-center'
    });
 
    });
  }

}
