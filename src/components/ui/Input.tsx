import React from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: object;
  inputStyle?: object;
}

export const Input = React.forwardRef<TextInput, InputProps>(
  ({ label, error, leftIcon, rightIcon, className = '', containerStyle, inputStyle, ...props }, ref) => {
    return (
      <View className={`mb-4 ${className}`}>
        {label && (
          <Text className="text-sm font-medium text-text dark:text-dark-text mb-1">
            {label}
          </Text>
        )}
        <View
          className={`flex-row items-center bg-card dark:bg-dark-card border rounded-xl px-4 h-14 ${
            error ? 'border-red-500' : 'border-border dark:border-dark-border'
          }`}
          style={containerStyle}
        >
          {leftIcon && <View className="mr-2">{leftIcon}</View>}
          <TextInput
            ref={ref}
            className="flex-1 text-base text-text dark:text-dark-text h-full"
            placeholderTextColor="#9ca3af"
            style={inputStyle}
            {...props}
          />
          {rightIcon && <View className="ml-2">{rightIcon}</View>}
        </View>
        {error && (
          <Text className="text-sm text-red-500 mt-1">{error}</Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';
