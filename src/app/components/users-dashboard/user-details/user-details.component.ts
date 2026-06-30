import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
      private _snackBar:SnackbarService 
    
  ) { }

  ngOnInit(): void {
    this.fetchDetails()
  }

  fetchDetails(){
    this.userId=this._routes.snapshot.paramMap.get('userId')!
    if(this.userId){
      this._usersService.fetchUserById(this.userId)
      .subscribe({
        next:data=>{
          this.userDetails=data
        },
        error:err=>{
         
        }
      })
    }
  }

}
