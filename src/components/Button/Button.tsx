import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Text } from '@components/Text';
import { styles, variantStyles, variantTextStyles } from './Button.styles';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
  containerStyle?: ViewStyle;
  titleStyle?: TextStyle;
}

const variantToContainerStyle = {
  primary: variantStyles.primary,
  secondary: variantStyles.secondary,
  outline: variantStyles.outline,
  ghost: variantStyles.ghost,
};

const variantToTextStyle = {
  primary: variantTextStyles.primary,
  secondary: variantTextStyles.secondary,
  outline: variantTextStyles.outline,
  ghost: variantTextStyles.ghost,
};

export function Button({
  title,
  variant = 'primary',
  loading = false,
  fullWidth,
  containerStyle,
  titleStyle,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const containerVariantStyle = variantToContainerStyle[variant];
  const textVariantStyle = variantToTextStyle[variant];
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.base,
        containerVariantStyle,
        fullWidth && styles.fullWidth,
        isDisabled && variant === 'primary' && styles.disabledPrimary,
        isDisabled && variant !== 'primary' && styles.disabled,
        containerStyle,
      ]}
      disabled={isDisabled}
      activeOpacity={0.8}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' || variant === 'secondary' ? '#FFFFFF' : undefined}
          size="small"
        />
      ) : (
        <Text
          variant="label"
          style={[styles.text, textVariantStyle, titleStyle]}
          numberOfLines={1}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}
