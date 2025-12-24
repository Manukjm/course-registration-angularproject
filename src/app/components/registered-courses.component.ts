import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService } from '../services/course.service';
import { Course } from '../models/course.model';

@Component({
  standalone: true,
  selector: 'app-registered-courses',
  imports: [CommonModule],
  template: `
    <h2 class="title">Registered Courses</h2>

    <div *ngIf="courses.length === 0" class="empty">
      No courses registered.
    </div>

    <div class="grid">
      <div class="card" *ngFor="let course of courses">
        <h3>{{ course.name }}</h3>
        <p>Credits: {{ course.credits }}</p>
        <p>🕒 {{ course.timeSlot }}</p>

        <button class="drop" (click)="drop(course.id)">Drop</button>
      </div>
    </div>
  `,
  styles: [`
    .grid { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(280px,1fr)); }
    .card { padding: 16px; background: #fff; border-radius: 10px; box-shadow: 0 8px 20px rgba(0,0,0,.1); }
    .drop { background:#e74c3c; color:#fff; border:none; padding:8px; border-radius:6px; cursor:pointer; }
    .empty { text-align:center; color:#777; }
  `]
})
export class RegisteredCoursesComponent implements OnInit {
  courses: Course[] = [];

  constructor(private service: CourseService) {}

  ngOnInit() {
    this.courses = this.service.getRegisteredCourses();
  }

  drop(id: number) {
    this.service.dropCourse(id);
    this.courses = this.service.getRegisteredCourses();
  }
}
