import { useState, useCallback } from 'react';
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
  setEmail: (text: string) => void;
  setPassword: (text: string) => void;
  submit: () => void;
}

export function useAuthController(): AuthController {
  const [email, setEmailState] = useState('');
  const [password, setPasswordState] = useState('');
  const [emailState, setEmailInputState] = useState<InputState>('empty');
  const [passwordState, setPasswordInputState] = useState<InputState>('empty');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();

  const { mutate: login, isPending } = useLogin();

  const setEmail = useCallback((text: string) => {
    setEmailState(text);
    setEmailError(undefined);
    setEmailInputState(text ? 'completed' : 'empty');
    setPasswordError(undefined);
    setPasswordInputState(password ? 'completed' : 'empty');
  }, [password]);

  const setPassword = useCallback((text: string) => {
    setPasswordState(text);
    setPasswordError(undefined);
    setPasswordInputState(text ? 'completed' : 'empty');
    setEmailError(undefined);
    setEmailInputState(email ? 'completed' : 'empty');
  }, [email]);

  const submit = useCallback(() => {
    let valid = true;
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
          setEmailError(msg);
          setEmailInputState('error');
          setPasswordError(msg);
          setPasswordInputState('error');
        },
      },
    );
  }, [email, password, login]);

  return {
    email,
    password,
    emailState,
    passwordState,
    emailError,
    passwordError,
    loading: isPending,
    setEmail,
    setPassword,
    submit,
  };
}
