import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService } from '../services/course.service';
import { Course } from '../models/course.model';

@Component({
  standalone: true,
  selector: 'app-timetable',
  imports: [CommonModule],
  template: `
    <h2 class="title">📅 Weekly Timetable</h2>

    <p class="subtitle">
      View your registered courses and their scheduled time slots.
    </p>

    <div *ngIf="courses.length === 0" class="empty">
      ❌ No courses registered yet.
    </div>

    <div class="timetable-grid" *ngIf="courses.length > 0">
      <div class="time-card" *ngFor="let c of courses">
        <h3>{{ c.name }}</h3>

        <span class="time-badge">
          🕒 {{ c.timeSlot }}
        </span>

        <p class="credits">
          Credits: {{ c.credits }}
        </p>
      </div>
    </div>
  `,
  styles: [`
    .title {
      text-align: center;
      margin-bottom: 6px;
    }

    .subtitle {
      text-align: center;
      color: #666;
      margin-bottom: 30px;
    }

    .empty {
      text-align: center;
      font-size: 16px;
      color: #888;
      margin-top: 40px;
    }

    .timetable-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 20px;
      padding: 10px;
    }

    .time-card {
      background: white;
      border-radius: 14px;
      padding: 20px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.08);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .time-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 18px 35px rgba(0,0,0,0.15);
    }

    .time-card h3 {
      margin-top: 0;
      color: #2c3e50;
    }

    .time-badge {
      display: inline-block;
      margin: 10px 0;
      padding: 6px 12px;
      background: #eef2ff;
      color: #4f46e5;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 600;
    }

    .credits {
      color: #555;
      margin-top: 8px;
    }
  `]
})
export class TimetableComponent implements OnInit {
  courses: Course[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courses = this.courseService.getRegisteredCourses();
  }
}
