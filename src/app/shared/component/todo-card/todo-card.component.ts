import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/user.model';
import { MAT_DIALOG_DATA, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { TodoFormComponent } from '../todo-form/todo-form.component';
import { TodoApiService } from '../../service/todo-api.service';
// import { EventEmitter } from 'stream';

@Component({
  selector: 'app-todo-card',
  templateUrl: './todo-card.component.html',
  styleUrls: ['./todo-card.component.scss']
})
export class TodoCardComponent implements OnInit {

  @Output() emitRemoveId$ = new EventEmitter<any>()

  constructor(private _matDialog:MatDialog, private _todooServ:TodoApiService) { }

  @Input() todoObj!:Itodo ;

  ngOnInit(): void {
  }


   onEdit(){
        let config=  new MatDialogConfig() ;
            config.width = '400px',
            config.height = '300px' ;
            config.data = this.todoObj ;
        let matRef = this._matDialog.open(TodoFormComponent, config) ;
            matRef.afterClosed()
             .subscribe({
                  next:res=>{
                     this.todoObj=  res ;
                    console.log(res);
                  }
             })
   }

 onRemove(){
         let config = new MatDialogConfig() ;
         config .width ='200px' ;
         config.height = '200px';

         let matRef = this._matDialog.open(GetConfirmComponent,config) ;
           matRef.afterClosed()
           .subscribe({
                 next:res=>{
                    if(res){
                             this.emitRemoveId$.emit(this.todoObj.id)
                               console.log('deleted successfully....!')

                    }

                 }
            })
 }


}
