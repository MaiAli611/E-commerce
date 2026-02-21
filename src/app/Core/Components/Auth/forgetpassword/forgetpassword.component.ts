import { AuthService } from './../../../Services/auth/auth.service';
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ResetcodeComponent } from "../resetcode/resetcode.component";

@Component({
  selector: 'app-forgetpassword',
  imports: [ReactiveFormsModule, ResetcodeComponent],
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.scss',
})
export class ForgetpasswordComponent {

  authService:AuthService=inject(AuthService);
 router:Router=inject(Router);

  errMsg : WritableSignal <string> = signal<string>('');
  isLoading:WritableSignal <boolean> = signal<boolean>(false);
  forgetPasswordFlag:boolean = true;
  resetCodeFlag:boolean = false;


  
forgetPasswordForm:FormGroup = new FormGroup({
  email : new FormControl(null,[Validators.required,Validators.email]),
}, )


submitForgetPasswordForm(){

if (this.forgetPasswordForm.valid){
  this.isLoading.set(true)
 this.authService.forgetPassword(this.forgetPasswordForm.value).subscribe({
  next : res =>{
   this.isLoading.set(false);
   this.forgetPasswordFlag=false;
   this.resetCodeFlag=true;

  },
  error : err =>{
    this.errMsg.set(err.error.message)
         this.isLoading.set(false)
    console.log(this.errMsg());
  }
 })
}
}}

