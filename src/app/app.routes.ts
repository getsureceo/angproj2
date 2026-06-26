import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { NotFound } from './not-found/not-found';
import { UsersComponent } from './users-component/users-component';
import { UserComponent } from './user-component/user-component';
import { ProductsComponent } from './products-component/products-component';
import { ProductComponent } from './product-component/product-component';
import { LoginComponent } from './login-component/login-component';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {path:'home', component: Home},
    {path:'about', component: AboutUs},
    {path:'kids', loadComponent: () => import('./kids/kids').then(m => m.Kids)},

    {path:'users', component:UsersComponent, canActivate:[authGuard]},
    {path:'user', component:UserComponent},

    {path:'products', component:ProductsComponent, canActivate:[authGuard]},
    {path:'product/:id', component:ProductComponent},

    {path:'login', component:LoginComponent},


    {path:'**', component:NotFound},
    
];
