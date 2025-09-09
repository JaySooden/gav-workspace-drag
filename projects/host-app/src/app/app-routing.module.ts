import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { loadRemoteModule } from '@angular-architects/module-federation';

const MFE_APP_URL = "http://localhost:4300/remoteEntry.js";

const routes: Routes = [
  {path: '', redirectTo: '/Components-list', pathMatch: 'full'},
  {path: 'Components-list', component: HomeComponent},
  {
    path: 'engagements-list', 
    loadChildren: () => {
      return loadRemoteModule({
        remoteEntry: MFE_APP_URL,
        remoteName: "mfeApp",
        exposedModule: "./TodoListModule"
      }).then(m => m.TodoListModule).catch(err => console.log(err));
    }
  },
  // Routes for quadrant outlets
  {
    path: 'mfe/todo-list',
    outlet: 'quadrant1',
    loadChildren: () => {
      return loadRemoteModule({
        remoteEntry: MFE_APP_URL,
        remoteName: "mfeApp",
        exposedModule: "./TodoListModule"
      }).then(m => m.TodoListModule).catch(err => console.log(err));
    }
  },
  {
    path: 'mfe/todo-list',
    outlet: 'quadrant2',
    loadChildren: () => {
      return loadRemoteModule({
        remoteEntry: MFE_APP_URL,
        remoteName: "mfeApp",
        exposedModule: "./TodoListModule"
      }).then(m => m.TodoListModule).catch(err => console.log(err));
    }
  },
  {
    path: 'mfe/todo-list',
    outlet: 'quadrant3',
    loadChildren: () => {
      return loadRemoteModule({
        remoteEntry: MFE_APP_URL,
        remoteName: "mfeApp",
        exposedModule: "./TodoListModule"
      }).then(m => m.TodoListModule).catch(err => console.log(err));
    }
  },
  {
    path: 'mfe/todo-list',
    outlet: 'quadrant4',
    loadChildren: () => {
      return loadRemoteModule({
        remoteEntry: MFE_APP_URL,
        remoteName: "mfeApp",
        exposedModule: "./TodoListModule"
      }).then(m => m.TodoListModule).catch(err => console.log(err));
    }
  },
  {
    path: 'mfe/engagements-list',
    outlet: 'quadrant1',
    loadChildren: () => {
      return loadRemoteModule({
        remoteEntry: MFE_APP_URL,
        remoteName: "mfeApp",
        exposedModule: "./EngagementsListModule"
      }).then(m => m.EngagementsListModule).catch(err => console.log(err));
    }
  },
  {
    path: 'mfe/engagements-list',
    outlet: 'quadrant2',
    loadChildren: () => {
      return loadRemoteModule({
        remoteEntry: MFE_APP_URL,
        remoteName: "mfeApp",
        exposedModule: "./EngagementsListModule"
      }).then(m => m.EngagementsListModule).catch(err => console.log(err));
    }
  },
  {
    path: 'mfe/engagements-list',
    outlet: 'quadrant3',
    loadChildren: () => {
      return loadRemoteModule({
        remoteEntry: MFE_APP_URL,
        remoteName: "mfeApp",
        exposedModule: "./EngagementsListModule"
      }).then(m => m.EngagementsListModule).catch(err => console.log(err));
    }
  },
  {
    path: 'mfe/engagements-list',
    outlet: 'quadrant4',
    loadChildren: () => {
      return loadRemoteModule({
        remoteEntry: MFE_APP_URL,
        remoteName: "mfeApp",
        exposedModule: "./EngagementsListModule"
      }).then(m => m.EngagementsListModule).catch(err => console.log(err));
    }
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

export const routeCompArr = [HomeComponent];
