import {
  Component,
  inject
} from "@angular/core";

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from "@angular/forms";

import { Router,RouterLink } from "@angular/router";

import { AuthService } from "../../services/Auth.service";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: "./login.component.html",
  styleUrl: "./login.component.scss"
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = false;
  error = "";

  loginForm = this.fb.nonNullable.group({

    email: [
      "",
      [
        Validators.required,
        Validators.email
      ]
    ],

    password: [
      "",
      [
        Validators.required
      ]
    ]

  });


  async login(): Promise<void> {

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;
    }

    this.loading = true;
    this.error = "";

    try {

      await this.authService.login(
        this.loginForm.getRawValue()
      );

      this.loading = false;

      // Navigate after successful login
      this.router.navigate([
        "/command-center"
      ]);

    } catch (err: any) {

      this.loading = false;

      this.error =
        err?.error?.detail ??
        "Invalid email or password.";

      console.error(
        "Login failed:",
        err
      );
    }
  }
}