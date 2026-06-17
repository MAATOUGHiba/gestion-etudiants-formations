export interface AdminUser {
  id: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  admin: AdminUser;
}
