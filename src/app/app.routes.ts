import { Routes } from "@angular/router";

export const routes: Routes = [

  // =========================
  // Public Pages
  // =========================

  {
    path: "",
    loadComponent: () =>
      import("./pages/home/home.component")
        .then((m) => m.HomeComponent),
  },

  {
    path: "login",
    loadComponent: () =>
      import("./features/login/login.component")
        .then((m) => m.LoginComponent),
  },


  // =========================
  // Admin
  // =========================

  {
    path: "admin",
    loadComponent: () =>
      import("./features/admin-dashboard/admin-dashboard.component")
        .then((m) => m.AdminDashboardComponent),
  },


  // =========================
  // Student
  // =========================

  {
    path: "dashboard",
    loadComponent: () =>
      import("./features/student-dashboard/student-dashboard.component")
        .then((m) => m.StudentDashboardComponent),
  },


  // =========================
  // Instructor
  // =========================

  {
    path: "instructor",
    loadComponent: () =>
      import("./features/instructor-dashboard/instructor-dashboard")
        .then((m) => m.InstructorDashboardComponent),
  },


  // =========================
  // Enrollments
  // =========================

  {
    path: "enrollments",
    loadComponent: () =>
      import("./features/enrollment-list/enrollment-list")
        .then((m) => m.EnrollmentListComponent),
  },

  {
    path: "enroll",
    loadComponent: () =>
      import("./features/enrollment-form/enrollment-form.component")
        .then((m) => m.EnrollmentFormComponent),
  },


  // =========================
  // Courses
  // =========================

  {
    path: "courses/:id",
    loadComponent: () =>
      import("./features/course-detail/course-detail.component")
        .then((m) => m.CourseDetailComponent),
  },


  // =========================
  // Grades
  // =========================

  {
    path: "grade-submission",
    loadComponent: () =>
      import("./features/grade-submission/grade-submission.component")
        .then((m) => m.GradeSubmissionComponent),
  },


  // =========================
  // Fallback
  // =========================

  {
    path: "**",
    redirectTo: "",
  },
];