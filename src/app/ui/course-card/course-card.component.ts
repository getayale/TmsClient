import { Component, input, output } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Course } from "../../models/course.model";

@Component({
  selector: "tms-course-card",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./course-card.component.html",
  styleUrl: "./course-card.component.scss",
})
export class CourseCardComponent {

  // Receives a Course object from the parent component
  course = input.required<Course>();

  // Sends the selected course back to the parent component
  enrollClicked = output<Course>();

}