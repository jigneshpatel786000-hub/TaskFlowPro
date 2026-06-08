import { da } from 'zod/locales'
import { axiosClient } from '../api/axiosClient'
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from '../types/auth.types'

export const authService = {
    login : async (payload: LoginRequest): Promise<AuthResponse> => {
        const {data} = await axiosClient.post<AuthResponse>('/auth/login', payload)
        return data
    },
     register: async (payload: RegisterRequest): Promise<void> => {
    await axiosClient.post('/auth/register', payload)
  },
}