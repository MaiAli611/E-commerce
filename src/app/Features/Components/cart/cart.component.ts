import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CartService } from '../../Services/cart/cart.service';
import { CartData } from '../../../Shared/Models/Icart';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent implements OnInit {

  cartData:WritableSignal<CartData>=signal <CartData>({} as CartData)
  cartService:CartService=inject(CartService);

ngOnInit(): void {
  this.getLoggedUserCard()  
}

getLoggedUserCard(){
this.cartService.getLoggedUserCart().subscribe((res)=>{
this.cartData.set(res.data)
})
}

updateProductCartCount(productId:string , count:number){
  this.cartService.updateProductCartCount(productId,count.toString()).subscribe({
    next : res => {
      this.cartData.set(res.data);

      const totalQuantity = res.data.products.reduce(
        (acc: number, item: any) => acc + item.count,
        0
      );

      this.cartService.NoOfCartItems.next(totalQuantity);
    }
  })
}
removeSpecificProductFromCart(productId:string ){
  this.cartService.removeSpecificProductFromCart(productId).subscribe({
    next : res => {
      this.cartData.set(res.data)
      this.cartService.NoOfCartItems.next(res.numOfCartItems)
    }
  })
}
clearCart(){
  this.cartService.clearCart().subscribe({
    next : res => {
      this.getLoggedUserCard()
            this.cartService.NoOfCartItems.next(0)

    }
  })
}

}





