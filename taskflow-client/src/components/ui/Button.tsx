import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean
  loadingText?: string
  variant?: 'primary' | 'secondary' | 'danger'
}

const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

const Button = ({
  children,
  isLoading = false,
  loadingText = 'Please wait...',
  variant = 'primary',
  disabled,
  className = '',
  ...rest
}: ButtonProps): React.JSX.Element => {
  return (
    <button
      disabled={isLoading || disabled}
      className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${className}`}
      {...rest}
    >
      {isLoading ? loadingText : children}
    </button>
  )
}

export default Button