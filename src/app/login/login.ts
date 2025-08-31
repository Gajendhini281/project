import { HttpClient } from '@angular/common/http';

import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})


export class Login {
  email = '';
  password = '';
  message = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
  const credentials = { email: this.email, password: this.password };

  this.http.post('http://localhost:3000/login', credentials)
    .subscribe(
      (response: any) => {
        if (response.success) {
          this.message = 'Login successful!';
          this.router.navigate(['/meetingSchedule']);  
        } else {
        
          this.message = 'Invalid email or password. Please register as a new user.';
        }
      },
      (error) => {
        console.error('Error logging in', error);
        this.message = 'Server error. Please try again later.';
      }
    );}
}
