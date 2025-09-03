import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EngagementsListModule } from './engagements-list/engagements-list.module';
import { TodoListModule } from './todo-list/todo-list.module';


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    TodoListModule,
    EngagementsListModule,

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
