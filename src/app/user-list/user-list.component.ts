import { Component, OnInit } from '@angular/core';
import { UserService, User } from '../user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html'
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = true;
  error = '';

  // New user form data
  newUser: User = {
    name: { firstname: '', lastname: '' },
    email: '',
    phone: '',
    username: ''
  };

  constructor(private userService: UserService) {}

    ngOnInit(): void {
      this.loadUsers();
    }

  loadUsers() {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load users';
        this.loading = false;
        console.error(err);
      }
    });
  }

  addUser() {
    if (!this.newUser.name.firstname || !this.newUser.email) {
      alert('Fill firstname and email!');
      return;
    }
    
    this.userService.addUser(this.newUser).subscribe({
      next: (user) => {
        this.users.push(user);
        this.newUser = {
          name: { firstname: '', lastname: '' },
          email: '',
          phone: '',
          username: ''
        };
        alert('User added! (fake API)');
      },
      error: (err) => console.error('Add failed', err)
    });
  }

  deleteUser(id: number) {
    if (confirm('Delete user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.users = this.users.filter(u => u.id !== id);
          alert('User deleted! (fake API)');
        },
        error: (err) => console.error('Delete failed', err)
      });
    }
  }

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
}