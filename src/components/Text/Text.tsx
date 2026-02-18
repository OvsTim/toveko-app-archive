import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { styles, variantStyles } from './Text.styles';

export type TextVariant = 'body' | 'caption' | 'label' | 'title' | 'heading';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  children: React.ReactNode;
}

const variantToStyle = {
  body: variantStyles.body,
  caption: variantStyles.caption,
  label: variantStyles.label,
  title: variantStyles.title,
  heading: variantStyles.heading,
};

export function Text({ variant = 'body', style, children, ...rest }: TextProps) {
  const variantStyle = variantToStyle[variant];
  return (
    <RNText style={[styles.base, variantStyle, style]} {...rest}>
      {children}
    </RNText>
  );
}
