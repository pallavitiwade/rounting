import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { Ifair } from 'src/app/models/fair';
import { FairService } from 'src/app/services/fair.service';

@Component({
  selector: 'app-fair-details',
  templateUrl: './fair-details.component.html',
  styleUrls: ['./fair-details.component.scss']
})
export class FairDetailsComponent implements OnInit {
fairId!:string;
fairObj!:Ifair

  constructor(
    private _routes:ActivatedRoute,
   private _fairService:FairService 
    
  ) { }

  ngOnInit(): void {
    this._routes.params.subscribe((params:Params)=>{
      this.fairId=params['fairId']
      if(this.fairId){
        this._fairService.fetchFiarById(this.fairId)
        .subscribe({
          next:data=>{
            this.fairObj=data
          },
        })
      }
    })

  }

}
