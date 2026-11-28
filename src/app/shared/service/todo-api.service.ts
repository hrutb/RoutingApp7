import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Itodo } from '../model/user.model';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoApiService {
//    todos:Itodo[] = [
//   {
//     id: 1,
//     title: "Buy Groceries",
//     content: "Purchase milk, bread, eggs, and fruits from the supermarket."
//   },
//   {
//     id: 2,
//     title: "Finish Project",
//     content: "Complete the dashboard UI and submit the final report."
//   },
//   {
//     id: 3,
//     title: "Workout",
//     content: "Go to the gym for a 45-minute strength training session."
//   },
//   {
//     id: 4,
//     title: "Read Book",
//     content: "Read 30 pages of the current self-improvement book."
//   },
//   {
//     id: 5,
//     title: "Call Parents",
//     content: "Have a catch-up call with parents in the evening."
//   }
// ];


constructor(private _http:HttpClient) { }

  todoUrl = environment.Base_url ;


 onEdit(){

 }

  fetchTodo():Observable<Itodo>{
     return this._http.get<Itodo>(`${this.todoUrl}/todos.json`);

   }



 fetchtodoById(id:any):Observable<Itodo>{

    let todoIdUrl = `${this.todoUrl}/todos/${id}.json`
    return this._http.get<Itodo>(todoIdUrl)
 }



 createTodo(newTodo:Itodo):Observable<Itodo>{
         return this._http.post<Itodo>(`${this.todoUrl}/todos.json`, newTodo) ;
 }

 updateTodo(updateTodo:Itodo, todoId:any):Observable<Itodo>{
       let updateUrl = `${this.todoUrl}/todos/${todoId}.json`
              return this._http.patch<Itodo>(updateUrl, updateTodo)
  }


  deleteTodo(id:any):Observable<any>{
       let removeUrl =`${this.todoUrl}/todos/${id}.json`
        return this._http.delete(removeUrl) ;
     }






}
