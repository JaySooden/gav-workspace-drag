import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { EngagementsListComponent } from './engagements-list/engagements-list.component';
import { TodoListComponent } from './todo-list/todo-list.component';
import { EngagementsListComponent } from './engagements-list/engagements-list.component';


const routes: Routes = [
  {path: '', redirectTo: '/engagements-list', pathMatch: 'full'},
  {path: 'engagements-list', component: TodoListComponent},
  // {path: 'engagements-list', component: EngagementsListComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
