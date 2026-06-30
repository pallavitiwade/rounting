import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from 'src/app/models/user';
import { FormUtilityService } from 'src/app/services/form-utility.service';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { UserServiceService } from 'src/app/services/user-service.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  isINeditmode: boolean = false
  userForm!: FormGroup
  edituser!: Iuser
  userId!: string

  constructor(
    private _usersService: UserServiceService,
    private _snackBar: SnackbarService,
    private _router: Router,
    private _routes: ActivatedRoute,
    private _formutility: FormUtilityService



  ) { }

  ngOnInit(): void {
    this.createUserForm()
    this.addSkillControl()
    this.permanentAddHandler()
    this.isAddsome()
    this.patchUserDetails()

  }
    // this.patchSkills()


    patchUserDetails(){
    this.userId = this._routes.snapshot.paramMap.get('userId')!
    if (this.userId) {
      this.isINeditmode = true
      this._usersService.fetchUserById(this.userId)
        .subscribe({
          next: res => {
            console.log(res)
            this.edituser = res;
            this.userForm.patchValue({ ...this.edituser })//skills array >>1 st control angular

            this._formutility.pathFormArr(res.skills, this.skillsArr)
            if(res.userRole==="candidate"){
              this.userForm.disable()
            }else{
              this.userForm.enable()
            }

            if(this.formControls['address'].get('current')?.valid){
              this.formControls['isAddSame'].enable()
              this.formControls['address'].get('permanent')?.patchValue(this.edituser.address.permanent)
            }
          }
        })

    }
  }

  

  patchSkills() {
    this.skillsArr.clear()
    this.edituser.skills.forEach(skill => {
      let skillControl = new FormControl(skill, [Validators.required])
      this.skillsArr.push(skillControl)
    })
  }

  isAddsome() {
    this.formControls['isAddSame'].valueChanges
      .subscribe(val => {
        if (val) {
          let currenAdd = this.formControls['address'].get('current')?.value;
          this.formControls['address'].get('permanent')?.patchValue(currenAdd)
          this.formControls['address'].get('permanent')?.disable()
        } else if (this.isINeditmode && !val) {
          this.formControls['address'].get('permanent')?.patchValue(this.edituser.address.permanent)
          this.formControls['address'].get('permanent')?.enable()

        }
        else {
          this.formControls['address'].get('permanent')?.reset()
          this.formControls['address'].get('permanent')?.enable()
        }
      })
  }

  permanentAddHandler() {
    this.formControls['address'].get('current')?.valueChanges
      .subscribe(val => {
        if (this.formControls['address'].get('current')?.valid) {
          this.formControls['isAddSame'].enable()
        } else {
          this.formControls['isAddSame'].reset()
          this.formControls['isAddSame'].disable()
        }
      })

  }



  createUserForm() {
    this.userForm = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl('candidate'),
      profileDescription: new FormControl(null, [Validators.required]),
      profileImage: new FormControl(null, [Validators.required]),
      experienceYears: new FormControl(null, [Validators.required]),
      isActive: new FormControl(null, [Validators.required]),
      isAddSame: new FormControl({ value: null, disabled: true }, [
        Validators.required]),
      address: new FormGroup({
        current: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('india'),
          zipcode: new FormControl(null, [Validators.required]),
        }),
        permanent: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('india'),
          zipcode: new FormControl(null, [Validators.required]),
        }),


      }),
      skills: new FormArray([])
    })
  }

  addSkillControl() {
    if (this.formControls['skills'].valid) {
      let skillControl = new FormControl(null, [Validators.required])
      this.skillsArr.push(skillControl)
    }
  }

  get formControls() {
    return this.userForm.controls
  }

  get skillsArr() {
    return this.formControls['skills'] as FormArray
  }

  onUserAdd() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched()
    } else {
      let userDetails: Iuser = { ...this.userForm.getRawValue(), userId: Date.now().toString() };
      this._usersService.addUser(userDetails)
        .subscribe({
          next: res => {
            this._snackBar.openSnackBar(res.msg);
            this._router.navigate(['/users'])
          },
          error: err => {
            this._snackBar.openSnackBar(err)
          }
        })
    }

  }

onUserUpdate(){
  if(this.userForm.invalid){
    this.userForm.markAllAsTouched()
  }else{
    let UPDATE_USER:Iuser={...this.userForm.value, userId:this.edituser.userId}
    this._usersService.updateUser(UPDATE_USER)
    .subscribe({
      next:res=>{
        this._snackBar.openSnackBar(res.msg)
        this._router.navigate(['users'])
      },
      error:err=>{
        this._snackBar.openSnackBar(err)
      }
    })
  }
}



}
