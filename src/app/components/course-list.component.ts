import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CourseService } from '../services/course.service';
import { Course } from '../models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2 class="title">Available Courses</h2>

    <div class="grid">
      <div class="card" *ngFor="let c of courses">
        <h3>{{ c.name }}</h3>

        <p><strong>Credits:</strong> {{ c.credits }}</p>

        <p *ngIf="c.prerequisite" class="badge">
          Prerequisite: {{ c.prerequisite }}
        </p>

        <p class="time">🕒 {{ c.timeSlot }}</p>

        <button (click)="register(c)">
          Register
        </button>
      </div>
    </div>
  `,
  styles: [`
    .title {
      text-align: center;
      margin-bottom: 20px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 24px;
      padding: 10px;
    }

    .card {
      background: #fff;
      padding: 18px;
      border-radius: 14px;
      box-shadow: 0 8px 20px rgba(0,0,0,.08);
      transition: transform .3s ease, box-shadow .3s ease;
    }

    /* ✅ Hover animation */
    .card:hover {
      transform: translateY(-8px);
      box-shadow: 0 18px 40px rgba(0,0,0,.18);
    }

    h3 {
      margin-top: 0;
      color: #2c3e50;
    }

    .badge {
      display: inline-block;
      padding: 4px 10px;
      background: #eef2ff;
      color: #4f46e5;
      border-radius: 8px;
      font-size: 13px;
      margin-bottom: 8px;
    }

    .time {
      color: #555;
      margin-bottom: 14px;
    }

    button {
      width: 100%;
      padding: 12px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: #fff;
      border: none;
      border-radius: 10px;
      font-size: 15px;
      cursor: pointer;
      transition: transform .2s ease, box-shadow .2s ease;
    }

    /* ✅ Button hover */
    button:hover {
      transform: scale(1.04);
      box-shadow: 0 10px 25px rgba(0,0,0,.25);
    }

    button:active {
      transform: scale(0.96);
    }
  `]
})
export class CourseListComponent {

  courses: Course[];

  constructor(
    private service: CourseService,
    private router: Router
  ) {
    // ✅ Load course catalog
    this.courses = this.service.getCourses();
  }

  register(course: Course): void {
    this.service.registerCourse(course);

    // ✅ Auto navigate to Registered Courses
    this.router.navigate(['/registered']);
  }
}
