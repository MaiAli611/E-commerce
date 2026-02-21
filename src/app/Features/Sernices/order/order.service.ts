import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { enviroment } from '../../../../Enviroment/enviroment';
import { shippingAddressData } from '../../../Shared/Models/data';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  httpClient:HttpClient=inject(HttpClient);

  createCashOrder(cartId:string , data:shippingAddressData):Observable<any>
  {
  return  this.httpClient.post(`${enviroment.baseUrl}/api/v1/orders/${cartId}` , 
      {
shippingAddress : data

    },
    {
      headers:{
        token:localStorage.getItem('userToken') || ""
      }
    }
  )
  }

  checkOut(cartId:string , data:shippingAddressData):Observable<any>
  {
  return  this.httpClient.post(`${enviroment.baseUrl}/api/v1/orders/checkout-session/${cartId}?url=${enviroment.domain}` , 
      {
shippingAddress : data

    },
    {
      headers:{
        token:localStorage.getItem('userToken') || ""
      }
    }
  )
  }
}
