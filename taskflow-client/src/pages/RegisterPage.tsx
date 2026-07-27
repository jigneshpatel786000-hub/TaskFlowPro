import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { authService } from '../services/authService'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { Link, useNavigate } from 'react-router-dom'
import type { RegisterRequest } from '../types/auth.types'
import type { AxiosError } from 'axios'

const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type RegisterFormData = z.infer<typeof registerSchema>

const RegisterPage = (): React.JSX.Element => {
  const [apiError, setApiError] = useState<string>('')
  const [isRegistered, setIsRegistered] = useState(false)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (formData: RegisterFormData): Promise<void> => {
    try {
      setApiError('')
      await authService.register(formData as RegisterRequest)
      setIsRegistered(true)
      navigate('/login')
    } catch (err) {
      const error = err as AxiosError<{ message: string }>
      setApiError(error.response?.data?.message ?? 'Unable to register. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Create an account</h1>
          <p className="text-gray-500 mt-2 text-sm">Register to start managing your tasks.</p>
        </div>

        {isRegistered && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-4">
            Registration successful. Redirecting to login...
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <Input
            label="Full Name"
            type="text"
            placeholder="Your full name"
            error={errors.fullName?.message}
            {...register('fullName')}
          />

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

          {apiError && (
            <div role="alert" className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg">
              {apiError}
            </div>
          )}

          <Button type="submit" isLoading={isSubmitting} loadingText="Registering...">
            Register
          </Button>

          <div className="text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 hover:text-blue-700">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RegisterPage
