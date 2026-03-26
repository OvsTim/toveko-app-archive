import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
  Image,
  ImageSourcePropType,
  ViewStyle,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Text } from '@components/Text';
import { styles, getStateStyles, floatingLabelConstants } from './Input.styles';
import { iconClose, iconEye, iconEyeOff } from '@assets/icons';

export type InputState = 'empty' | 'error' | 'completed';

export type InputErrorPosition = 'flow' | 'absolute';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  errorMessage?: string;
  state?: InputState;
  errorPosition?: InputErrorPosition;
  leftIcon?: ImageSourcePropType;
  rightIcon?: ImageSourcePropType;
  containerStyle?: ViewStyle;
  inputStyle?: TextInputProps['style'];
}

const { placeholderFontSize, floatingLabelFontSize, floatingLabelTop } = floatingLabelConstants;

export function Input({
  label,
  errorMessage,
  state = 'empty',
  errorPosition = 'flow',
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  placeholder,
  value,
  onFocus,
  onBlur,
  onChangeText,
  secureTextEntry,
  ...rest
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const floatedOpacity = useRef(new Animated.Value(0)).current;
  const stateStyles = getStateStyles(state, !!errorMessage);
  const showError = state === 'error' && errorMessage;
  const hasValue = (value?.length ?? 0) > 0;
  const isFloated = isFocused || hasValue;

  useEffect(() => {
    // Keep the initial password state masked and hide the eye toggle when the field is cleared.
    if (!hasValue) {
      setPasswordVisible(false);
    }
  }, [hasValue]);

  useEffect(() => {
    Animated.timing(floatedOpacity, {
      toValue: isFloated ? 1 : 0,
      duration: 160,
      useNativeDriver: true,
    }).start();
  }, [isFloated, floatedOpacity]);

  const wrapperStyle = [
    styles.inputWrapper,
    { borderColor: stateStyles.borderColor },
  ];

  const handleFocus = useCallback(
    (e: any) => {
      setIsFocused(true);
      onFocus?.(e);
    },
    [onFocus],
  );
  const handleBlur = useCallback(
    (e: any) => {
      setIsFocused(false);
      onBlur?.(e);
    },
    [onBlur],
  );
  const handleClear = useCallback(() => {
    onChangeText?.('');
  }, [onChangeText]);
  const handleTogglePassword = useCallback(() => {
    setPasswordVisible((v) => !v);
  }, []);

  const isPasswordField = secureTextEntry === true;
  const showClearButton = hasValue && !rightIcon && !isPasswordField;
  const showPasswordToggle = isPasswordField && hasValue;
  const effectiveRightIcon = showPasswordToggle
    ? (passwordVisible ? iconEye : iconEyeOff)
    : rightIcon;
  const showRightAction = showClearButton || showPasswordToggle || !!effectiveRightIcon;
  const floatingLabelText = label ?? placeholder;

  const inlineLabelOpacity = floatedOpacity.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const containerStyleComposed = [
    styles.container,
    errorPosition === 'absolute' && showError && styles.containerAbsoluteError,
    containerStyle,
  ];

  return (
    <View style={containerStyleComposed}>
      <View style={wrapperStyle}>
        {leftIcon ? (
          <View style={styles.leftIconArea} pointerEvents="none">
            <Image source={leftIcon} style={styles.leftIcon} resizeMode="contain" />
          </View>
        ) : null}
        {floatingLabelText ? (
          <View style={StyleSheet.absoluteFill} pointerEvents="none">
            <View
              style={[
                styles.floatingLabelWrap,
                leftIcon ? styles.floatingLabelWrapWithLeftIcon : undefined,
                { justifyContent: 'center' },
              ]}
            >
              <Animated.Text
                style={[styles.floatingLabelText, { fontSize: placeholderFontSize, opacity: inlineLabelOpacity }]}
                numberOfLines={1}
              >
                {floatingLabelText}
              </Animated.Text>
            </View>
            <View
              style={[
                styles.floatingLabelWrap,
                leftIcon ? styles.floatingLabelWrapWithLeftIcon : undefined,
                { justifyContent: 'flex-start', paddingTop: floatingLabelTop },
              ]}
            >
              <Animated.Text
                style={[
                  styles.floatingLabelText,
                  styles.floatingLabelTextFloated,
                  { fontSize: floatingLabelFontSize, opacity: floatedOpacity },
                ]}
                numberOfLines={1}
              >
                {floatingLabelText}
              </Animated.Text>
            </View>
          </View>
        ) : null}
        <TextInput
          style={[
            styles.input,
            isPasswordField ? styles.inputSecureCenter : styles.inputAlignTop,
            isPasswordField ? styles.inputSecureAndroidStable : undefined,
            leftIcon ? styles.inputWithLeftIcon : undefined,
            showRightAction ? styles.inputWithRightIcon : undefined,
            inputStyle,
          ]}
          placeholder={floatingLabelText ? undefined : placeholder}
          placeholderTextColor={stateStyles.placeholderColor}
          selectionColor="#A0A0A0"
          cursorColor="#A0A0A0"
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={isPasswordField ? !passwordVisible : undefined}
          underlineColorAndroid="transparent"
          {...rest}
        />
        {showRightAction ? (
          <View style={styles.rightIconArea}>
            {showClearButton ? (
              <TouchableOpacity
                style={styles.rightIconButton}
                onPress={handleClear}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                accessibilityLabel="Очистить"
                accessibilityRole="button"
              >
                <Image source={iconClose} style={styles.rightIconImage} resizeMode="contain" />
              </TouchableOpacity>
            ) : showPasswordToggle ? (
              <TouchableOpacity
                style={styles.rightIconButton}
                onPress={handleTogglePassword}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                accessibilityLabel={passwordVisible ? 'Скрыть пароль' : 'Показать пароль'}
                accessibilityRole="button"
              >
                <Image
                  source={passwordVisible ? iconEye : iconEyeOff}
                  style={styles.rightIconImagePassword}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            ) : effectiveRightIcon ? (
              <Image source={effectiveRightIcon} style={styles.rightIconImage} resizeMode="contain" />
            ) : null}
          </View>
        ) : null}
      </View>
      {showError ? (
        <Text
          variant="caption"
          style={errorPosition === 'absolute' ? styles.errorTextAbsolute : styles.errorText}
        >
          {errorMessage}
        </Text>
      ) : null}
    </View>
  );
}
