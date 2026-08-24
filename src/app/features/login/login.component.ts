import { Component, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";

import { AuthService } from "../../services/Auth.service";

@Component({
  selector: "app-login",
  imports: [FormsModule],
  templateUrl: "./login.component.html",
  styleUrl: "./login.component.scss",
})
export class LoginComponent {

  private auth = inject(AuthService);
  private router = inject(Router);

  username = "";
  password = "";

  error = signal<string | null>(null);
  loading = signal(false);

  async login(): Promise<void> {

    this.error.set(null);
    this.loading.set(true);

    try {

      await this.auth.login({
        username: this.username,
        password: this.password,
      });

      const user = this.auth.currentUser();

      if (!user) {
        throw new Error("User profile was not loaded.");
      }

      // Admin → Admin Dashboard
      if (user.role === "Admin") {

        await this.router.navigate(["/admin"]);

      }

      // Student → Student Dashboard
      else if (user.role === "Student") {

        await this.router.navigate(["/dashboard"]);

      }

      // Instructor → Instructor Dashboard
      else if (user.role === "Instructor") {

        await this.router.navigate(["/instructor"]);

      }

      // Unknown role
      else {

        this.error.set("Unknown user role.");

      }

    } catch (error) {

      console.error("Login failed:", error);

      this.error.set(
        "Invalid username or password."
      );

    } finally {

      this.loading.set(false);
    }
  }
}