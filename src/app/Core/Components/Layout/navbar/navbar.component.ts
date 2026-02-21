import { MyTranslateService } from './../../../Services/MyTranslate/my-translate.service';
import { CartService } from './../../../../Features/Services/cart/cart.service';
import { Component, effect, OnInit, WritableSignal, signal, inject } from '@angular/core';
import { FlowbiteService } from '../../../Services/flowbite/flowbite.service';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../Services/auth/auth.service';
import { TranslateCompiler, TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive, TranslatePipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  
  myTranslateService:MyTranslateService=inject(MyTranslateService);

cartItem:WritableSignal<number>=signal<number>(0)

  isLogIn:boolean =false;
  
 constructor(private flowbiteService: FlowbiteService , public authService:AuthService, public cartService:CartService ) {
    effect(()=>{
   if(this.authService.userData()!=null){

  this.isLogIn=true
    }
    else{
      this.isLogIn=false
    }   
   })
 }

  ngOnInit(): void {
   this.cartService.NoOfCartItems.subscribe({
    next : data =>{
      this.cartItem.set(data)
    }
   })
    
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
}
