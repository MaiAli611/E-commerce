import { CartService } from './../../Services/cart/cart.service';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from './../../Sernices/order/order.service';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-shipping-address',
  imports: [ReactiveFormsModule],
  templateUrl: './shipping-address.component.html',
  styleUrl: './shipping-address.component.scss',
})
export class ShippingAddressComponent implements OnInit {

  fb: FormBuilder = inject(FormBuilder);
  orderService: OrderService = inject(OrderService);
  activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  router: Router = inject(Router);
  cartService:CartService=inject(CartService);

  cartId!: string;

  ShippingAddressForm: FormGroup = this.fb.group({
    details: [null, [Validators.required]],
    phone: [null, [Validators.required]],
    city: [null, [Validators.required]],
  });

  ngOnInit()  {
    this.cartId = this.activatedRoute.snapshot.paramMap.get('id')!;
  }

  submitShippingAddressFormCash() {
    if (this.ShippingAddressForm.valid) {
      this.orderService.createCashOrder(this.cartId, this.ShippingAddressForm.value).subscribe({
        next: (res) => {
          console.log(res);
          this.router.navigate(['allorders']);
          this.cartService.NoOfCartItems.next(0)
        },
        error: (err) => {
          console.log(err);
        }
     
      });
    }
  }
  submitShippingAddressFormOnline() {
    if (this.ShippingAddressForm.valid) {
      this.orderService.checkOut(this.cartId, this.ShippingAddressForm.value).subscribe({
        next: (res) => {
      window.open(res.session.url,'_self')
        }
      });
    }
  }
}