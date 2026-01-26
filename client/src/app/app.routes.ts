import { Routes } from '@angular/router';
import { Home } from './home/home';
import { MemberList } from './members/member-list/member-list';
import { MemberDetail } from './members/member-detail/member-detail';
import { Lists } from './lists/lists';
import { Messages } from './messages/messages';
import { Register } from './register/register';
import { authGuard } from './_guards/auth-guard';

export const routes: Routes = [
    { path: '', component: Home },

    { path: 'home', component: Home },
    { path: 'members', component: MemberList, canActivate: [authGuard] },
    { path: 'members/:id', component: MemberDetail , canActivate: [authGuard]},
    { path: 'register', component: Register , canActivate: [authGuard]},
    { path: 'lists', component: Lists , canActivate: [authGuard]},
    { path: 'messages', component: Messages , canActivate: [authGuard]},
    { path: '**', component: Home, pathMatch: 'full' }
    
];
