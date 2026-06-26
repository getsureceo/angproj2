import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users-component',
  imports: [],
  templateUrl: './users-component.html',
  styleUrl: './users-component.css',
})
export class UsersComponent {
  users = [
    { id:101, name: 'John Doe', email: 'chiru@gmail.com'},  
    { id:102, name: 'Jane Smith', email: 'jane@gmail.com'},
    { id:103, name: 'Bos Smith', email: 'bos@gmail.com'}
  ]
  router = inject(Router)

  viewDetails(user: any) {
    this.router.navigate(['/user'],{queryParams:user});
  }
}
