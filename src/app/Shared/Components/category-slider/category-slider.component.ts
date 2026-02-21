import { Category } from './../../Models/Iproduct';
import { CategoryService } from './../../../Features/Services/category/category.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { TranslatePipe } from '@ngx-translate/core';
import { MyTranslateService } from '../../../Core/Services/MyTranslate/my-translate.service';

@Component({
  selector: 'app-category-slider',
  imports: [CarouselModule,TranslatePipe],
  templateUrl: './category-slider.component.html',
  styleUrl: './category-slider.component.scss',
})
export class CategorySliderComponent implements OnInit {
  myTranslateService:MyTranslateService=inject(MyTranslateService);

    customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    rtl:true,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
    
      400: {
        items: 7
      }
    },
    nav: false
  }

categoryList:WritableSignal<Category[]>=signal<Category[]>([]);

categoryService:CategoryService=inject(CategoryService);

ngOnInit(): void {
    this.getAllCategories();
}


getAllCategories(){
this.categoryService.getAllCategories().subscribe((res)=>{
  this.categoryList.set(res.data)
  console.log(this.categoryList());
})
}
}
