import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AccountService } from '../_services/account-service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-nav',
  imports: [FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrls: ['./nav.css'],
})
export class Nav {
  private router = inject(Router);
  accountService = inject(AccountService);
  model: any = {};
  private toastr = inject(ToastrService);

  login() {
    console.log(this.model);
    this.accountService.login(this.model).subscribe({
      next: (response) => {
        console.log('Login successful', response);
        this.router.navigateByUrl('/members');

      },
      error: (error) => {
        console.error('Login failed', error);
        this.toastr.error(error.error);
      }
    });
  }

  logout() {
    this.accountService.logout();
    this.router.navigateByUrl('/home');
  }

  editProfile() {
    // TODO: Implement navigation to edit profile page
    // Example: this.router.navigate(['/edit-profile']);
    console.log('Edit Profile clicked');
  }
}