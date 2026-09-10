import {
  Component,
  inject,
  OnInit,
} from "@angular/core";

import { RouterLink } from "@angular/router";

import { CourseStore } from "../../store/course.store";
import { AuthService } from "../../services/Auth.service";

@Component({
  selector: "app-course",
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: "./course.html",
  styleUrl: "./course.scss",
})
export class CourseComponent implements OnInit {

  readonly courseStore = inject(CourseStore);
  readonly auth=inject(AuthService);


  ngOnInit(): void {
    this.courseStore.loadCourses();
  }


  get courses() {
    return this.courseStore.entities();
  }
}