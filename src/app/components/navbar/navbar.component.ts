import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  constructor(
     private _authservice:AuthService,
      private _snackBar:SnackbarService,
       private _router:Router
     
    
  ) { }

  ngOnInit(): void {

  }

onLogOut(){
  this._authservice.logOut()
  .subscribe({
    next:res=>{
      this._snackBar.openSnackBar(res.msg)
      this._router.navigate([''])
       
    },
    error:err=>{
      this._snackBar.openSnackBar(err.msg)

    }
  })

}

}
