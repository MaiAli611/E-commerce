import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../Services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-resetnewpassword',
  imports: [ReactiveFormsModule],
  templateUrl: './resetnewpassword.component.html',
  styleUrl: './resetnewpassword.component.scss',
})
export class ResetnewpasswordComponent {
 authService:AuthService=inject(AuthService);
 router:Router=inject(Router);

  errMsg : WritableSignal <string> = signal<string>('');
  isLoading:WritableSignal <boolean> = signal<boolean>(false);
 

resetNewPasswordForm:FormGroup = new FormGroup({
  email : new FormControl(null,[Validators.required,Validators.email]),
  newPassword : new FormControl(null,[Validators.required,Validators.pattern(/^[A-z][a-z0-9]{7,20}$/)]),
}, )


submitresetNewPasswordForm(){

if (this.resetNewPasswordForm.valid){
  this.isLoading.set(true)
 this.authService.resetNewPassword(this.resetNewPasswordForm.value).subscribe({
  next : res =>{
   this.isLoading.set(false);
   localStorage.setItem('userToken', res.token);
   this.authService.decodeUserDate();
   this.router.navigate(['home']);
 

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
