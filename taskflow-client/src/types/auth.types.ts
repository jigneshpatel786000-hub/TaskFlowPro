export interface User {
  id: number
  fullName: string
  email: string
}

export interface AuthResponse {
  token: string
  fullName: string
  email: string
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