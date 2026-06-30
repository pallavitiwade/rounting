import { Component, OnInit } from '@angular/core';
import { Iuser } from 'src/app/models/user';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { UserServiceService } from 'src/app/services/user-service.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
userArr !:Array<Iuser>
  constructor(
    private _userService:UserServiceService,
      private _snackBar:SnackbarService 

  ) { }

  ngOnInit(): void {
this. getUsers()
  }


  getUsers(){
    this._userService.fetchUsers()
    .subscribe({
      next:data=>{
        this.userArr=data;
      },
      error:err=>{
        this._snackBar.openSnackBar('err')
      }
    })
  }
}
