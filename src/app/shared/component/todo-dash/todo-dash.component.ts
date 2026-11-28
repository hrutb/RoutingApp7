import { Component, OnInit } from '@angular/core';
import { TodoApiService } from '../../service/todo-api.service';
import { Itodo } from '../../model/user.model';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TodoFormComponent } from '../todo-form/todo-form.component';

@Component({
  selector: 'app-todo-dash',
  templateUrl: './todo-dash.component.html',
  styleUrls: ['./todo-dash.component.scss']
})
export class TodoDashComponent implements OnInit {

  constructor(private _todoService:TodoApiService, private matDialog:MatDialog) { }

  ngOnInit(): void {
     this.getAllTodo() ;
      console.log(this.todoArr)
  }
 todoArr:Itodo[] = []

  getAllTodo(){
    this._todoService.fetchTodo()
            .subscribe({
                    next:(res:any)=>{
                      for(let key in res){
                          this.todoArr.push({...res[key],id:key})
                        }
                         console.log(this.todoArr);
                    },
                    error:err=>{
                          console.log(err) ;
                      }
                 })
            }


 onAdd(){
     let  config = new MatDialogConfig() ;
         config.width = '400px';
        //  config.height = '800px' ;
        config.data = null
         config.autoFocus = true ;
         config.disableClose = true ;
        this.matDialog.open(TodoFormComponent,config)
          .afterClosed()
          .subscribe(todo =>{
            this.todoArr.unshift(todo)
          })

  }

  onRemove(id:any){
        let getIndex = this.todoArr.findIndex(ele=>ele.id === id) ;
         this.todoArr.splice(getIndex,1) ;
          console.log('removed successfullly...!');
  }


}
