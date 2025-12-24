import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="nav">
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
        Courses
      </a>
      <a routerLink="/registered" routerLinkActive="active">
        Registered Courses
      </a>
      <a routerLink="/timetable" routerLinkActive="active">
        Timetable
      </a>
    </nav>

    <router-outlet></router-outlet>
  `,
  styles: [`
    .nav {
      display: flex;
      justify-content: center;
      gap: 30px;
      margin: 20px 0;
    }

    .nav a {
      cursor: pointer;
      text-decoration: none;
      font-weight: 600;
      color: #667eea;
      border-bottom: 2px solid transparent;
      padding-bottom: 4px;
    }

    .nav a.active {
      color: #764ba2;
      border-bottom: 3px solid #764ba2;
    }
  `]
})
export class App {}
