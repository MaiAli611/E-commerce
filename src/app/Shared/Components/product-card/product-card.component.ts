import { product } from './../../Models/Iproduct';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CartService } from '../../../Features/Services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { MyTranslateService } from '../../../Core/Services/MyTranslate/my-translate.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink,TranslatePipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
      myTranslateService:MyTranslateService=inject(MyTranslateService);

  toastr = inject(ToastrService);
  product=input<product>({} as product);
  cartService:CartService=inject(CartService);

  addProductToCart(productId:string){
    this.cartService.addProductToCart(productId).subscribe((res)=> {

    this.toastr.success(res.message,'',{
      timeOut:2000,
      progressBar:true,
      positionClass:'toast-top-center'
    });
 this.cartService.NoOfCartItems.next(res.numOfCartItems)
    });
  }

}
