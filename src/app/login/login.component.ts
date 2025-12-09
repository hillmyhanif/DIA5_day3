import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private router: Router) { 
    // If already logged in, redirect to users page
    if(localStorage.getItem('token')) {
      this.router.navigate(['/users']);
    }
  }

  login() {
    // only for login checking
    if (this.username && this.password) {
      localStorage.setItem('token', 'fake-jwt-token' + Date.now());
      this.router.navigate(['/users']);
    } else {
      alert('Please enter username and password');
    }
  }
}
