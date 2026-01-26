import { Component, inject, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../_services/account-service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  private accountService = inject(AccountService);
  private toastr = inject(ToastrService);

  //membersFromHomeComponent = input.required<any[]>();
  cancelRegister = output<boolean>();
  model: any = {};

  register() {
    this.accountService.register(this.model).subscribe({
      next: (response) => {
        console.log('Registration successful', response);
        this.cancel();
      },
      error: (error) => {
        console.error('Registration failed', error);
        this.toastr.error(error.error);
      }
    });
  }

  cancel() {
    this.cancelRegister.emit(false);
  }
}
