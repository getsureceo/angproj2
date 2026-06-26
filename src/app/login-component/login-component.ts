import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  username:string = ''
  password:string = ''

  authService = inject(AuthService)

  loginFunc(){
    console.log(this.username)
    this.authService.login(this.username, this.password)
  }
}
