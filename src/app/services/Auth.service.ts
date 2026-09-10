import { Injectable, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";

import { environment } from "../../environments/environment";

export interface TmsUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable({
  providedIn: "root"
})
export class AuthService {

  private http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.apiUrl}/auth`;

  // =========================
  // CURRENT USER
  // =========================

  currentUser =
    signal<TmsUser | null>(null);

  // =========================
  // TOKENS
  // =========================

  private accessToken: string | null = null;

  private refreshToken: string | null = null;

  // =========================
  // LOGIN
  // =========================

  async login(
    credentials: LoginRequest
  ): Promise<void> {

    const response =
      await firstValueFrom(
        this.http.post<AuthResponse>(
          `${this.apiUrl}/login`,
          credentials
        )
      );

    this.accessToken =
      response.accessToken;

    this.refreshToken =
      response.refreshToken;

    // Decode the access token
    // and build the current user.
    this.setCurrentUserFromToken(
      response.accessToken
    );

    console.log("Login successful");
  }

  // =========================
  // GET ACCESS TOKEN
  // =========================

  getAccessToken(): string | null {

    return this.accessToken;
  }

  // =========================
  // DECODE JWT
  // =========================

  private setCurrentUserFromToken(
    token: string
  ): void {

    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    const role =
      payload[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ] ??
      payload.role ??
      "Student";

    this.currentUser.set({
      id:
        payload[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
        ] ??
        payload.sub ??
        "",

      email:
        payload.email ??
        "",

      firstName:
        payload.FirstName ??
        payload.firstName ??
        "",

      lastName:
        payload.LastName ??
        payload.lastName ??
        "",

      role
    });
  }

  // =========================
  // REFRESH TOKEN
  // =========================

  async refresh(): Promise<void> {

    if (!this.refreshToken) {

      throw new Error(
        "No refresh token available."
      );
    }

    const response =
      await firstValueFrom(
        this.http.post<AuthResponse>(
          `${this.apiUrl}/refresh`,
          {
            refreshToken:
              this.refreshToken
          }
        )
      );

    // Replace BOTH tokens.
    // This is refresh-token rotation.
    this.accessToken =
      response.accessToken;

    this.refreshToken =
      response.refreshToken;

    // Update the user information
    // from the new access token.
    this.setCurrentUserFromToken(
      response.accessToken
    );
  }

  // =========================
  // ROLE CHECK
  // =========================

  hasRole(role: string): boolean {

    const user =
      this.currentUser();

    return (
      user?.role === role ||
      user?.role === "Admin"
    );
  }

  // =========================
  // LOGOUT
  // =========================

  logout(): void {

    this.accessToken = null;

    this.refreshToken = null;

    this.currentUser.set(null);
  }

  // =========================
  // AUTH STATUS
  // =========================

  isLoggedIn(): boolean {

    return this.accessToken !== null;
  }

  // =========================
  // REGISTER
  // =========================

  register(
    request: RegisterRequest
  ) {

    return this.http.post<{ message: string }>(
      `${this.apiUrl}/register`,
      request
    );
  }
}