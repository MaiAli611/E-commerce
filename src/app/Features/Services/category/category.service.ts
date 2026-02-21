import { HttpClient } from '@angular/common/http';
import {  Injectable } from '@angular/core';
import { enviroment } from '../../../../Enviroment/enviroment';
import { Observable } from 'rxjs';
import { AllCategoriesResponse } from '../../../Shared/Models/Icategory';
import { Category } from '../../../Shared/Models/Iproduct';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  constructor(private httpClient: HttpClient) {}

 
  getAllCategories(): Observable<AllCategoriesResponse> {
    return this.httpClient.get<AllCategoriesResponse>(
      `${enviroment.baseUrl}/api/v1/categories`
    );
  }


  getSpecificCategory(categoryId: string): Observable<{ data: Category }> {
    return this.httpClient.get<{ data: Category }>(
      `${enviroment.baseUrl}/api/v1/categories/${categoryId}`
    );
  }
}


