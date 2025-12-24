import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CourseService {

  private courses: Course[] = [
    { id: 1, name: 'Angular Basics', credits: 3, timeSlot: 'Mon 10-12' },
    { id: 2, name: 'Advanced Angular', credits: 4, prerequisite: 'Angular Basics', timeSlot: 'Tue 10-12' },
    { id: 3, name: 'Web Development', credits: 3, timeSlot: 'Mon 10-12' }
  ];

  private registered: Course[] = [];

  getCourses() {
    return this.courses;
  }

  getRegisteredCourses() {
    return this.registered;
  }

  registerCourse(course: Course) {
    if (!this.registered.find(c => c.id === course.id)) {
      this.registered.push(course);
    }
  }

  dropCourse(id: number) {
    this.registered = this.registered.filter(c => c.id !== id);
  }
}
