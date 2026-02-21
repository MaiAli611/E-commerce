import { Pipe, PipeTransform } from '@angular/core';
import { product } from '../../Models/Iproduct';

@Pipe({
  name: 'searchProduct',
})
export class SearchProductPipe implements PipeTransform {

  transform(productList:product[],userSearch:string): product[]  {
    return productList.filter((product)=>{
      return product.title.toLowerCase().includes(userSearch.toLowerCase())
    });
    
  }

}
