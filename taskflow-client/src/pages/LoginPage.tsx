import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services/authService'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import type { AxiosError } from 'axios'
import { Link, useNavigate } from 'react-router-dom'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginFormData = z.infer<typeof loginSchema>

const LoginPage = (): React.JSX.Element => {
  const { login } = useAuth()
  const [apiError, setApiError] = useState<string>('')
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (formData: LoginFormData): Promise<void> => {
    try {
      setApiError('')
      const response = await authService.login(formData)
      login(
        {
          id: response.id,
          fullName: response.fullName,
          email: response.email,
        },
        response.token
      )
      navigate('/dashboard')
    } catch (err) {
      const error = err as AxiosError<{ message: string }>
      setApiError(
        error.response?.data?.message ?? 'Invalid email or password'
      )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">TaskFlow Pro</h1>
          <p className="text-gray-500 mt-2 text-sm">Sign in to your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">

          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />

          {/* API Error */}
          {apiError && (
            <div role="alert" className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg">
              {apiError}
            </div>
          )}

          

          <Button
            type="submit"
            isLoading={isSubmitting}
            loadingText="Signing in..."
          >
            Sign In
          </Button>

          <div className="text-center text-sm text-gray-500 mt-4">
            Don’t have an account?{' '}
            <Link to="/register" className="text-blue-600 hover:text-blue-700">
              Register
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LoginPage