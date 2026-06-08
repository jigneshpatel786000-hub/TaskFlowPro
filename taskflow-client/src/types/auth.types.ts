export interface User {
  id: number
  fullName: string
  email: string
  role: string
}

export interface AuthResponse {
  token: string
  fullName: string
  email: string
  role: string
  id: number
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  fullName: string
  email: string
  password: string
}