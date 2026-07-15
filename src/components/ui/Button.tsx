import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps, View } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  textClassName?: string;
  textStyle?: object;
}

export const Button = ({
  title,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  textClassName = '',
  textStyle,
  disabled,
  ...props
}: ButtonProps) => {
  const baseStyles = 'flex-row items-center justify-center rounded-xl font-medium active:opacity-80';
  
  const variants = {
    primary: 'bg-primary',
    secondary: 'bg-card dark:bg-dark-card',
    outline: 'border-2 border-primary bg-transparent',
    ghost: 'bg-transparent',
  };

  const sizes = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg',
  };

  const textColors = {
    primary: 'text-white',
    secondary: 'text-text dark:text-dark-text',
    outline: 'text-primary',
    ghost: 'text-primary',
  };

  const disabledStyles = disabled || isLoading ? 'opacity-50' : '';

  return (
    <TouchableOpacity
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'primary' ? 'white' : '#3b82f6'} className="mr-2" />
      ) : leftIcon ? (
        <View className="mr-2">{leftIcon}</View>
      ) : null}
      
      <Text className={`font-semibold ${textColors[variant]} ${leftIcon ? 'ml-2' : ''} ${rightIcon ? 'mr-2' : ''} ${textClassName}`} style={textStyle}>
        {title}
      </Text>
      
      {!isLoading && rightIcon && <View className="ml-2">{rightIcon}</View>}
    </TouchableOpacity>
  );
};
