import {
  Component,
  computed,
  inject,
  signal,
} from "@angular/core";
import { rxResource } from "@angular/core/rxjs-interop";

import { CourseCardComponent } from "../../ui/course-card/course-card.component";
import { Course } from "../../models/course.model";
import { CourseService } from "../../services/course.service";

@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [CourseCardComponent],
  templateUrl: "./student-dashboard.component.html",
  styleUrl: "./student-dashboard.component.scss",
})
export class StudentDashboardComponent {
  // Inject the CourseService
  private api = inject(CourseService);

  // Student information
  studentName = signal("Getayalew Teshale");
  earnedCredits = signal(45);

  // Computed signal
  graduationStatus = computed(() =>
    this.earnedCredits() >= 120
      ? "Eligible for Graduation"
      : "In Progress"
  );

  // Load courses from the ASP.NET Core API
  coursesResource = rxResource({
    stream: () => this.api.getAll(),
  });

  // Selected course
  selectedCourse = signal<Course | null>(null);

  // Update earned credits
  registerForClass() {
    this.earnedCredits.update((c) => c + 3);
  }

  // Handle enrollment request
  handleEnroll(course: Course) {
    this.selectedCourse.set(course);
    console.log("Enrollment requested for:", course.title);
  }
}