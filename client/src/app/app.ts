import { Component, inject, OnInit, signal } from '@angular/core';
import { Nav } from "./nav/nav";
import { AccountService } from './_services/account-service';
import { Home } from "./home/home";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Nav, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected accountService = inject(AccountService);
  protected readonly title = 'Dating App'; //signal('client');


  async ngOnInit() {
    this.setCurrentUser();
  };

  setCurrentUser() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) { return; }
    this.accountService.currentUser.set(user);
  }


}
