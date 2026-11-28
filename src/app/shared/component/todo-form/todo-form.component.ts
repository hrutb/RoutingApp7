import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/user.model';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TodoApiService } from '../../service/todo-api.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  todoForm!:FormGroup ;
 IsInEditMode:boolean = false ;
@Output() updateTodo$ =  new EventEmitter<Itodo>()

  constructor(
    private _todoServ : TodoApiService,
    private _matrDialogRef : MatDialogRef<TodoFormComponent> ,
    @Inject(MAT_DIALOG_DATA) public data:Itodo
  ) { }

  ngOnInit(): void {
     this. onCreateForm() ;
      console.log(this.data);
      if(this.data){
            this.IsInEditMode =true ;
            this.todoForm.patchValue(this.data);
      }
  }

  onCreateForm(){
     this.todoForm = new FormGroup({
        title     : new FormControl(null,Validators.required),
        completed : new FormControl(null,Validators.required),


     })

  }

  onSubmitTodo(){
     if(this.todoForm.invalid) {
      this.todoForm.markAllAsTouched()
     }
     else {
      let todoObj = this.todoForm.getRawValue();
      this._todoServ.createTodo(todoObj)
      .subscribe ({
        next : res => {
          this._matrDialogRef.close(todoObj)
        },
        error:err=>{
           console.log(err);
        }

      })
     }

  }

  onUpdateTodo(){
     let updatedObj:Itodo= this.todoForm.value ;
     this.updateTodo$.emit(updatedObj) ;
      this._matrDialogRef.close(updatedObj) ;
  }
}
