import { Routes } from '@angular/router';
import { CourseListComponent } from './components/course-list.component';
import { RegisteredCoursesComponent } from './components/registered-courses.component';
import { TimetableComponent } from './components/timetable.component';

export const routes: Routes = [
  { path: '', component: CourseListComponent },
  { path: 'registered', component: RegisteredCoursesComponent },
  { path: 'timetable', component: TimetableComponent }
];
