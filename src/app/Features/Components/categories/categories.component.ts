import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoryService } from '../../Services/category/category.service';
import { Category } from '../../../Shared/Models/Icategory';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'], 
})
export class CategoriesComponent implements OnInit {
  categoryList: WritableSignal<Category[]> = signal<Category[]>([]);
  selectedCategoryId: WritableSignal<string | null> = signal<string | null>(null);

  categoryService:CategoryService = inject(CategoryService);

  ngOnInit(): void {
    this.getAllCategories();
  }

  getAllCategories() {
    this.categoryService.getAllCategories().subscribe((res) => {
      this.categoryList.set(res.data);
      console.log(this.categoryList());
    });
  }

}