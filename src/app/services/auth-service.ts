import { inject, Service } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class AuthService {

    isAuthenticated:boolean = false;

    router = inject(Router)

    dbUsers = [
        { username: 'admin', password: 'admin123' },
        { username: 'user', password: 'user123' }
    ]

    login(inputUsername: string, inputPassword: string):void{
        console.log(inputUsername, inputPassword)
        if(this.dbUsers.find(user => user.username === inputUsername && user.password === inputPassword)){
            this.isAuthenticated = true;
            this.router.navigate(['/products']);
        }
        else{
            alert('You are not authenticated')
        }
    } 
    isAuthenticatedUser():boolean{
        return this.isAuthenticated
    }
    

}
