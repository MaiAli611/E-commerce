import { BrandService } from './../../Services/Brand/brand.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-brand-details',
  templateUrl: './brand-details.component.html',
  styleUrls: ['./brand-details.component.scss']
})
export class BrandDetailsComponent implements OnInit {

  brandService:BrandService = inject(BrandService);
  activatedRoute:ActivatedRoute = inject(ActivatedRoute);

  brand: WritableSignal<any> = signal({});

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      const id = params['id'];
      if (id) this.getSpecificBrand(id);
    });
  }

  getSpecificBrand(id: string) {
    this.brandService.getSpecificBrand(id).subscribe(res => {
      this.brand.set(res.data);
      console.log(this.brand());
    });
  }
}