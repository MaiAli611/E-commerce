import { product } from './../../../Shared/Models/Iproduct';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { enviroment } from '../../../../Enviroment/enviroment';
import { Observable } from 'rxjs';
import { AllProductsResponce } from '../../../Shared/Models/Iproduct';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private httpClient:HttpClient){

  }

  getAllProducts():Observable<AllProductsResponce>
  {
    return this.httpClient.get<AllProductsResponce>(`${enviroment.baseUrl}/api/v1/products`)
  }

  getSpecificProduct(productId:string):Observable<{data:product}>
  {
        return this.httpClient.get<{data:product}>(`${enviroment.baseUrl}/api/v1/products/${productId}`)

  }
}
