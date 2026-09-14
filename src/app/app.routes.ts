import { Routes } from "@angular/router";
import { roleGuard } from "./guard/role.guard";

export const routes: Routes = [

  // =========================
  // PUBLIC PAGES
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
      import("./features/login/login/login")
        .then((m) => m.LoginComponent),
  },

  // =========================
  // ADMIN
  // =========================

  {
    path: "admin",
    loadComponent: () =>
      import("./features/admin-dashboard/admin-dashboard.component")
        .then((m) => m.AdminDashboardComponent),

    canActivate: [
      roleGuard("Admin")
    ],
  },

  {
    path: "command-center",
    loadComponent: () =>
      import("./features/admin-dashboard/admin-dashboard.component")
        .then((m) => m.AdminDashboardComponent),

    canActivate: [
      roleGuard("Admin")
    ],
  },

  {
    path: "admin/users/create",
    loadComponent: () =>
      import("./features/admin-dashboard/create-user/create-user")
        .then((m) => m.CreateUserComponent),

    canActivate: [
      roleGuard("Admin")
    ],
  },

  // =========================
  // STUDENT
  // =========================

  {
    path: "dashboard",
    loadComponent: () =>
      import("./features/student-dashboard/student-dashboard.component")
        .then((m) => m.StudentDashboardComponent),

    canActivate: [
      roleGuard("Student")
    ],
  },

  // =========================
  // INSTRUCTOR
  // =========================

  {
    path: "instructor",
    loadComponent: () =>
      import("./features/instructor-dashboard/instructor-dashboard")
        .then((m) => m.InstructorDashboardComponent),

    canActivate: [
      roleGuard("Instructor")
    ],
  },

  // =========================
  // ENROLLMENTS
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
  // COURSES
  // =========================

  {
    path: "courses/:id",
    loadComponent: () =>
      import("./features/course-detail/course-detail.component")
        .then((m) => m.CourseDetailComponent),
  },

  {
    path: "courses",
    loadComponent: () =>
      import("./features/course/course")
        .then((m) => m.CourseComponent),
  },

  // =========================
  // GRADES
  // =========================

  {
    path: "grade-submission",
    loadComponent: () =>
      import("./features/grade-submission/grade-submission.component")
        .then((m) => m.GradeSubmissionComponent),

    canActivate: [
      roleGuard("Instructor")
    ],
  },

  // =========================
  // UNAUTHORIZED
  // =========================

  {
    path: "unauthorized",
    loadComponent: () =>
      import("./pages/unauthorized/unauthorized/unauthorized")
        .then((m) => m.UnauthorizedComponent),
  },

  // =========================
  // FALLBACK
  // =========================

  {
    path: "**",
    redirectTo: "",
  },
];