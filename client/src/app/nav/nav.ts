import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AccountService } from '../_services/account-service';

@Component({
  selector: 'app-nav',
  imports: [FormsModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
loggedIn=false;
private accountService = inject(AccountService);
model: any = {};

login() {
  console.log(this.model);
  this.accountService.login(this.model).subscribe({
    next: (response) => {
      console.log('Login successful', response);
    },
    error: (error) => {
      console.error('Login failed', error);
    }
  });
}

}
