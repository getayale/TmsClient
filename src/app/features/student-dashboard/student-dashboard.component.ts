import {
  Component,
  computed,
  signal,
} from "@angular/core";

import {CourseComponent } from "../course/course";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [
   CourseComponent,
    RouterLink
],
  templateUrl: "./student-dashboard.component.html",
  styleUrl: "./student-dashboard.component.scss",
})
export class StudentDashboardComponent {

  studentName = signal("Getayalew Teshale");

  earnedCredits = signal(45);

  showCourses = signal(false);

  graduationStatus = computed(() =>
    this.earnedCredits() >= 120
      ? "Eligible for Graduation"
      : "In Progress"
  );


  registerForClass() {
    this.earnedCredits.update(
      credits => credits + 3
    );
  }


  toggleCourses() {
    this.showCourses.update(
      visible => !visible
    );
  }
}