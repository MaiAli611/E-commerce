import { CheckPlatformService } from './../../../Shared/Services/checkPlatform/check-platform.service';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { enviroment } from '../../../../Enviroment/enviroment';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartResponse } from '../../../Shared/Models/Icart';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  checkPlatformService:CheckPlatformService=inject(CheckPlatformService);

  NoOfCartItems:BehaviorSubject<number> = new BehaviorSubject<number>(0);

  httpClient: HttpClient = inject(HttpClient);

  constructor(){
    if(this.checkPlatformService.CheckIsPlatformBrowser()){
 this.getLoggedUserCart().subscribe({
      next:res=> {
        this.NoOfCartItems.next(res.numOfCartItems)
       
      }
    })
    
    }

   
  }

  addProductToCart(productId: string): Observable<any> {
    return this.httpClient.post(
      `${enviroment.baseUrl}/api/v1/cart`,
      {
        productId: productId,
      },
      {
        headers: {
          token: localStorage.getItem('userToken') || '',
        },
      },
    );
  }

  getLoggedUserCart(): Observable<CartResponse> {
    return this.httpClient.get<CartResponse>(
      `${enviroment.baseUrl}/api/v1/cart`,
     
      {
        headers: {
          token: localStorage.getItem('userToken') || '',
        },
      },
    );
  }

  updateProductCartCount(productId: string,count:string): Observable<CartResponse> {
    return this.httpClient.put<CartResponse>(
      `${enviroment.baseUrl}/api/v1/cart/${productId}`,
      {
count:count
      },
     
      {
        headers: {
          token: localStorage.getItem('userToken') || '',
        },
      },
    );
  }

removeSpecificProductFromCart(productId: string): Observable<CartResponse> {
    return this.httpClient.delete<CartResponse>(
      `${enviroment.baseUrl}/api/v1/cart/${productId}`,
      {
        headers: {
          token: localStorage.getItem('userToken') || '',
        },
      },
    );
  }

clearCart(): Observable<any> {
    return this.httpClient.delete(
      `${enviroment.baseUrl}/api/v1/cart`,
      {
        headers: {
          token: localStorage.getItem('userToken') || '',
        },
      },
    );
  }



}
