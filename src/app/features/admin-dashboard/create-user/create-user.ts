import { Component, inject } from "@angular/core";
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from "@angular/forms";

import { AuthService } from "../../../services/Auth.service";

@Component({
  selector: "app-create-user",
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: "./create-user.html",
  styleUrl: "./create-user.scss"
})
export class CreateUserComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  loading = false;

  successMessage = "";
  errorMessage = "";

  userForm = this.fb.nonNullable.group({

    firstName: [
      "",
      Validators.required
    ],

    lastName: [
      "",
      Validators.required
    ],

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
        Validators.required,
        Validators.minLength(12)
      ]
    ],

    role: [
      "Instructor",
      Validators.required
    ]

  });


  createUser(): void {

    if (this.userForm.invalid) {

      this.userForm.markAllAsTouched();

      return;
    }

    this.loading = true;

    this.successMessage = "";
    this.errorMessage = "";

    this.authService
      .register(this.userForm.getRawValue())
      .subscribe({

        next: (response) => {

          this.loading = false;

          this.successMessage =
            response.message;

          this.userForm.reset({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            role: "Instructor"
          });

        },

        error: (err) => {

          this.loading = false;

          if (err.error?.errors) {

            this.errorMessage =
              err.error.errors.join(", ");

          } else {

            this.errorMessage =
              err.error?.detail ??
              "Failed to create user.";

          }

        }

      });
  }
}