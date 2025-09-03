import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EngagementsListComponent } from './engagements-list.component';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    EngagementsListComponent
  ],
  imports: [
    CommonModule,
    BrowserModule,
    RouterModule.forChild([
      {
        path: '',
        component: EngagementsListComponent
      }
    ])
  ]
})
export class EngagementsListModule { }
