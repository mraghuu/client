import { Component,inject, OnInit, Signal, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs/internal/lastValueFrom';
//import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly http = inject(HttpClient);
  protected readonly title = signal('client');
  protected readonly members = signal<any>([])

  async ngOnInit(){
    this.members.set( await this.getMembers());
  }

  async getMembers(){
    try{
      return lastValueFrom(this.http.get('https://localhost:5001/api/members'));
    }
    catch(err){
      console.error(err);
      throw err;
    }
  }
}