import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
alreadyHasAccount:boolean=false
loginForm!:FormGroup;
signupForm!:FormGroup;


  constructor(
    private _authservice:AuthService,
     private _snackBar:SnackbarService,
           private _router:Router
     
    
  ) { }

  ngOnInit(): void {
    this.createSignForm()
    this.createLogInForm()
    this.onLogin()


  }

  createSignForm(){
    this.signupForm=new FormGroup({
      email:new FormControl(null, [Validators.required]),
      password:new FormControl(null, [Validators.required]),
      userRole:new FormControl('admin')
    })
  }

  createLogInForm(){
     this.loginForm=new FormGroup({
      email:new FormControl(null, [Validators.required]),
      password:new FormControl(null, [Validators.required]),
    })
  }

  onLogin(){
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched()
    }else{
      let details=this.loginForm.value
      this._authservice.login(details)
      .subscribe({
        next:data=>{
          console.log(data)
          this._snackBar.openSnackBar(data.message)
          this._authservice.saveToken(data.token)
          this._authservice.saveUserRole(data.token)
          this._router.navigate(['home'])
        },
        error:err=>{
          console.log(err)
          this._snackBar.openSnackBar(err.error.message)
        }
      })
    }
  }

  onsignupForm(){
    if(this.signupForm.invalid){
      this.signupForm.markAllAsTouched()
    }else{
      let userDetails=this.signupForm.value;
      this._authservice.signUp(userDetails)
      .subscribe({
        next:data=>{
          console.log(data)
          this._snackBar.openSnackBar(data.message)
          this.alreadyHasAccount=true

        },
        error:err=>{
          console.log(err)
          this._snackBar.openSnackBar(err.error.message)

        }
      })

    }
  }

}
