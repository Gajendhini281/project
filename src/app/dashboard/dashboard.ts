import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  
   isLoggedIn = false;   // false = show Login button
  userName = 'User';    // placeholder, will show when logged in

  login() {
    this.isLoggedIn = true;
    this.userName = '';  // replace with actual username from login
  }

  logout() {
    this.isLoggedIn = false;
    this.userName = '';
  }
}

