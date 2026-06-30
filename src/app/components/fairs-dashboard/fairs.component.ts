import { Component, OnInit } from '@angular/core';
import { Ifair } from 'src/app/models/fair';
import { FairService } from 'src/app/services/fair.service';

@Component({
  selector: 'app-fairs',
  templateUrl: './fairs.component.html',
  styleUrls: ['./fairs.component.scss']
})
export class FairsComponent implements OnInit {
fairsArr:Ifair[]=[]


  constructor(
    private _fairService:FairService 
  ) { }

  ngOnInit(): void {
     this.getFairDetails()
  }


  getFairDetails(){
    this._fairService.fetchFairs()
    .subscribe({
      next:data=>{
        this.fairsArr=data
        console.log(data)
      },
      error:err=>{
        console.log(err)
      }
    })

  }



}
