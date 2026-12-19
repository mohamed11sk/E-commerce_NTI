import { Routes } from '@angular/router';
import { Home } from './pages/user/home/home';
import { ProductDetails } from './pages/user/product-details/product-details';
import { Product } from './pages/user/product/product';
import { About } from './pages/user/about/about';
import { Erorr } from './pages/erorr/erorr';
import { MainLayOut } from './layout/main-lay-out/main-lay-out';
import { AdminLayOut } from './layout/admin-lay-out/admin-lay-out';
import { DashBoard } from './pages/admin/dash-board/dash-board';
import { ManageUsers } from './pages/admin/manage-users/manage-users';
import { Manageproduct } from './pages/admin/manageproduct/manageproduct';
import { AuthLayOut } from './layout/auth-lay-out/auth-lay-out';
import { Login } from './pages/auth/login/login';
import { Signup } from './pages/auth/signup/signup';
import { Forgetpassword } from './pages/auth/forgetpassword/forgetpassword';
import { Confirmemail } from './pages/auth/confirmemail/confirmemail';
import { Resetpassword } from './pages/auth/resetpassword/resetpassword';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    component: MainLayOut,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'products', component: Product },
      { path: 'products/:id', component: ProductDetails },
    ],
  },
  {
    path: 'auth',
    component: AuthLayOut,
    canActivate: [guestGuard],
    canActivateChild: [guestGuard],
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
      { path: 'signup', component: Signup },
      { path: 'forgetpassword', component: Forgetpassword },
      { path: 'confirmemail', component: Confirmemail },
      { path: 'resetpassword/:id', component: Resetpassword },
    ],
  },
  {
    path: 'admin',
    component: AdminLayOut,
    canActivate: [adminGuard],
    canActivateChild: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashBoard },
      { path: 'manage-users', component: ManageUsers },
      { path: 'mange-product', component: Manageproduct },
    ],
  },
  { path: '**', component: Erorr, canActivate: [authGuard] },
];
