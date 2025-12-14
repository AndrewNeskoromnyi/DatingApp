import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = 'Dating App'; //signal('client');
private http=inject(HttpClient);
protected members = signal<any[]>([]);

async ngOnInit() {
  this.members.set(await this.getMembers());
};

/* 
async getMembers() {
  try {
    const response = await this.http.get<any[]>('https://localhost:5003/api/members').toPromise();
    this.members.set(response || []);
  } catch (error) {
    console.error('Error fetching members:', error);
  }; */


  
async getMembers() {
  try {
    return lastValueFrom(this.http.get<any[]>('https://localhost:5003/api/members'));
  } catch (error) {
    console.error('Error fetching members:', error);
    throw error;
  };
}
}