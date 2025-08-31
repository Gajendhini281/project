import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { RouterModule, Routes, ROUTES } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { Router } from '@angular/router';
import { App } from './app';
import { Login } from './login/login';

import { Meetingschedule } from './meetingschedule/meetingschedule';
import { HttpClientModule } from '@angular/common/http';
import { Register } from './register/register';
import { Dashboard } from './dashboard/dashboard';
const routes:Routes=[
      { path: '',
    component: Dashboard,   // 
    children: [
      { path: 'login', component: Login },
      { path: 'register', component: Register },
      { path: 'meetingschedule', component: Meetingschedule },
      {path:'**', redirectTo:'dashboard'}
    ]
  }
];

@NgModule({
  declarations: [
    App,
    Login,
    
    Meetingschedule,
    Register,
    Dashboard
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    RouterModule.forRoot(routes),
    HttpClientModule,
    FormsModule

  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
