import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import { tokenStorage } from '../utils/tokenStorage'
import { config } from 'zod/v4/core'
import { promise } from 'zod'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5056/api'

export const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

// Request interceptor — attach JWT token to every request
axiosClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = tokenStorage.getToken()
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error : AxiosError) => Promise.reject(error)
    )

    // Response interceptor — handle global errors
    axiosClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
     if (tokenStorage.getToken()) {   // only act if a token existed (expired session)
        tokenStorage.clear()
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)
