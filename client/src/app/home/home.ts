import { Component, inject, OnInit, signal } from '@angular/core';
import { Register } from "../register/register";
import { lastValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
private router = inject(Router);


  cancelRegisterMode(event: boolean) {
    this.registerMode.set(event);
  }

  registerMode = signal<boolean>(false);
  private http = inject(HttpClient);
  protected members = signal<any[]>([]);

  async ngOnInit() {
    const members = await this.getMembers();
    this.members.set(members as any[]);
  }

  register()
  {
    this.router.navigateByUrl('/register');
  }

  async getMembers() {
    try {
      return lastValueFrom(this.http.get<any[]>('https://localhost:5003/api/members'));
    } catch (error) {
      console.error('Error fetching members:', error);
      throw error;
    };
  }

}
