import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../Services/auth/auth.service';
import { ResetnewpasswordComponent } from "../resetnewpassword/resetnewpassword.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-resetcode',
  imports: [ReactiveFormsModule, ResetnewpasswordComponent],
  templateUrl: './resetcode.component.html',
  styleUrl: './resetcode.component.scss',
})
export class ResetcodeComponent {
 authService:AuthService=inject(AuthService);
 router:Router=inject(Router);

  errMsg : WritableSignal <string> = signal<string>('');
  isLoading:WritableSignal <boolean> = signal<boolean>(false);
  resetNewPasswordFlag:boolean = false;
  resetCodeFlag:boolean = true;


  
resetCodeForm:FormGroup = new FormGroup({
  resetCode : new FormControl(null,[Validators.required,Validators.pattern(/^[0-9]{4,}$/)]),
}, )


submitresetCodeForm(){

if (this.resetCodeForm.valid){
  this.isLoading.set(true)
 this.authService.verifyResetCode(this.resetCodeForm.value).subscribe({
  next : res =>{
   this.isLoading.set(false);
   this.resetCodeFlag=false;
   this.resetNewPasswordFlag=true;

  },
  error : err =>{
    this.errMsg.set(err.error.message)
         this.isLoading.set(false)
    console.log(this.errMsg());
  }
 })
}
}
}
