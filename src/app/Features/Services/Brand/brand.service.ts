import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../../../Enviroment/enviroment';
import { AllBrandsResponse } from '../../../Shared/Models/Ibrand';
import { Brand } from '../../../Shared/Models/Iproduct';

@Injectable({
  providedIn: 'root',
})
export class BrandService {

  constructor(private httpClient: HttpClient) {}

  getAllBrands(): Observable<AllBrandsResponse> {
    return this.httpClient.get<AllBrandsResponse>(
      `${enviroment.baseUrl}/api/v1/brands`
    );
  }

  getSpecificBrand(id: string): Observable<{ data: Brand }> {
    return this.httpClient.get<{ data: Brand }>(
      `${enviroment.baseUrl}/api/v1/brands/${id}`
    );
  }
}

