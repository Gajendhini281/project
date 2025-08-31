import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  


name = '';
  email = '';
  address = '';
  password = '';
  message = '';

    constructor(private http: HttpClient, private router: Router) {}  // ✅ inject Router


  register() {
    const newUser = {
      name: this.name,
      email: this.email,
      address: this.address,
      password: this.password
    };

  this.http.post('http://localhost:3000/register', newUser)
      .subscribe(
        (response: any) => {
          if (response.success) {
            this.message = 'Registration successful!';
            // Optional: redirect to login
            // this.router.navigate(['/login']);
          } else {
            this.message = 'Registration failed. Try again.';
          }
        },
        (error) => {
          console.error('Error registering', error);
          this.message = 'Server error. Please try again later.';
        }
      );
  }
}


