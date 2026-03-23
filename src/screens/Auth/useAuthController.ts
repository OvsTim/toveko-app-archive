import { useState, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation/types';
import type { InputState } from '@components';
import { useLogin } from '@query';

export interface AuthController {
  email: string;
  password: string;
  emailState: InputState;
  passwordState: InputState;
  emailError: string | undefined;
  passwordError: string | undefined;
  loading: boolean;
  isLoginDisabled: boolean;
  setEmail: (text: string) => void;
  setPassword: (text: string) => void;
  submit: () => void;
  goToRegister: () => void;
}

export function useAuthController(): AuthController {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'Auth'>>();
  const [email, setEmailState] = useState('');
  const [password, setPasswordState] = useState('');
  const [emailState, setEmailInputState] = useState<InputState>('empty');
  const [passwordState, setPasswordInputState] = useState<InputState>('empty');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [credentialsError, setCredentialsError] = useState<string | undefined>();

  const { mutate: login, isPending } = useLogin();
  const isLoginDisabled =
    !email.trim() ||
    !password.trim() ||
    emailState === 'error' ||
    passwordState === 'error' ||
    Boolean(emailError) ||
    Boolean(passwordError);

  const setEmail = useCallback((text: string) => {
    setEmailState(text);
    // If the previous submit failed with invalid credentials, the error is shared.
    // Editing either field must clear the shared error state for BOTH inputs.
    if (credentialsError) {
      setCredentialsError(undefined);
      setEmailError(undefined);
      setPasswordError(undefined);
      setEmailInputState(text ? 'completed' : 'empty');
      setPasswordInputState(password.trim() ? 'completed' : 'empty');
      return;
    }

    // Field-level errors (e.g. "Введите email") clear only for the edited field.
    setEmailError(undefined);
    setEmailInputState(text ? 'completed' : 'empty');
  }, [credentialsError, password]);

  const setPassword = useCallback((text: string) => {
    setPasswordState(text);
    // If the previous submit failed with invalid credentials, the error is shared.
    // Editing either field must clear the shared error state for BOTH inputs.
    if (credentialsError) {
      setCredentialsError(undefined);
      setPasswordError(undefined);
      setEmailError(undefined);
      setPasswordInputState(text ? 'completed' : 'empty');
      setEmailInputState(email.trim() ? 'completed' : 'empty');
      return;
    }

    // Field-level errors (e.g. "Введите пароль") clear only for the edited field.
    setPasswordError(undefined);
    setPasswordInputState(text ? 'completed' : 'empty');
  }, [credentialsError, email]);

  const submit = useCallback(() => {
    let valid = true;
    setCredentialsError(undefined);
    if (!email.trim()) {
      setEmailError('Введите email');
      setEmailInputState('error');
      valid = false;
    } else {
      setEmailError(undefined);
      setEmailInputState('completed');
    }
    if (!password.trim()) {
      setPasswordError('Введите пароль');
      setPasswordInputState('error');
      valid = false;
    } else {
      setPasswordError(undefined);
      setPasswordInputState('completed');
    }
    if (!valid) return;

    login(
      { login: email.trim(), password },
      {
        onError: () => {
          const msg = 'Неверный логин или пароль';
          setCredentialsError(msg);
          setEmailInputState('error');
          setPasswordError(msg);
          setPasswordInputState('error');
        },
      },
    );
  }, [email, password, login]);

  const goToRegister = useCallback(() => {
    navigation.navigate('Register');
  }, [navigation]);

  return {
    email,
    password,
    emailState,
    passwordState,
    emailError,
    passwordError,
    loading: isPending,
    isLoginDisabled,
    setEmail,
    setPassword,
    submit,
    goToRegister,
  };
}
