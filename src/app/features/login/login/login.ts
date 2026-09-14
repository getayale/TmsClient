import {
  Component,
  inject,
  signal
} from "@angular/core";

import {
  FormsModule
} from "@angular/forms";

import {
  Router
} from "@angular/router";

import {
  AuthService
} from "../../../services/Auth.service";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: "./login.html",
  styleUrl: "./login.scss"
})
export class LoginComponent {

  private readonly auth =
    inject(AuthService);

  private readonly router =
    inject(Router);

  email = "";

  password = "";

  loading =
    signal(false);

  error =
    signal<string | null>(null);

  async login(): Promise<void> {

    this.error.set(null);

    if (!this.email || !this.password) {
      this.error.set(
        "Email and password are required."
      );
      return;
    }

    this.loading.set(true);

    try {

      await this.auth.login({
        email: this.email,
        password: this.password
      });

      const user =
        this.auth.currentUser();

      if (!user) {
        throw new Error(
          "Unable to load user information."
        );
      }

      switch (user.role) {

        case "Admin":
          await this.router.navigate([
            "/admin"
          ]);
          break;

        case "Instructor":
          await this.router.navigate([
            "/instructor"
          ]);
          break;

        case "Student":
          await this.router.navigate([
            "/dashboard"
          ]);
          break;

        default:
          await this.router.navigate([
            "/unauthorized"
          ]);
      }

    } catch (error: any) {

      this.error.set(
        error?.error?.message ??
        "Login failed. Please check your credentials."
      );

    } finally {

      this.loading.set(false);
    }
  }
}