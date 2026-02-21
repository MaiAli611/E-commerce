import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Brand } from '../../../Shared/Models/Ibrand';
import { BrandService } from '../../Services/Brand/brand.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-brands',
  imports: [RouterModule],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss',
})
export class BrandsComponent {
 brandList: WritableSignal<Brand[]> = signal<Brand[]>([]);
  selectedBrandId: WritableSignal<string | null> = signal<string | null>(null);
Brand:WritableSignal<Brand>=signal<Brand>({} as Brand)

  brandService: BrandService = inject(BrandService);

  ngOnInit(): void {
    this.getAllBrands();
  }

  getAllBrands() {
    this.brandService.getAllBrands().subscribe((res) => {
      this.brandList.set(res.data);
      console.log(this.brandList());
    });
  }
}
