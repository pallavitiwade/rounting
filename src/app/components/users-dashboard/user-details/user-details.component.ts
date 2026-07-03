import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Iuser } from 'src/app/models/user';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { UserServiceService } from 'src/app/services/user-service.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {
userDetails !:Iuser
userId !:string

  constructor(
    private _routes:ActivatedRoute,
    private _usersService:UserServiceService,
      private _snackBar:SnackbarService,
      private _matDialog:MatDialog,
      private _router:Router
    
  ) { }

  ngOnInit(): void {
    this.fetchDetails()
  }

  fetchDetails(){
    this._routes.params.subscribe((param:Params)=>{
      this.userId=param['userId']

    if(this.userId){
      this._usersService.fetchUserById(this.userId)
      .subscribe({
        next:data=>{
          this.userDetails=data
        },
        error:err=>{
          console.log(err)
         
        }
      })
    }

    })
  }
  

  }


