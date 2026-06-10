import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-employee3',
  templateUrl: './employee3.component.html',
  styleUrls: ['./employee3.component.scss']
})
export class Employee3Component implements OnInit {

  @ViewChild('empform3')empform3!:NgForm

  FromDate:string=''
  ToDate:string=''

  constructor(private snackbar : MatSnackBar) { }

  ngOnInit(): void {
  }


  OnSubmit(){
    if(this.empform3.valid){
      this.empform3.reset()
      this.OpenSack(`Employee form is applyeded successfully...`)
    }
  }


  OpenSack(msg:string){
    this.snackbar.open(msg,'close',{
      duration : 3000,
      verticalPosition:'bottom',
      horizontalPosition:'center'
    })
  }

  FromToDate(){
    return this.FromDate && this.ToDate ? new Date(this.FromDate) > new Date(this.ToDate) : false
  }


}
