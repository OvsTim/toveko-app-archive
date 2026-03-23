import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { AuthScreen } from './AuthScreen';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
  }),
}));

const mockLoginMutate = jest.fn((_vars, options?: { onError?: () => void }) => {
  options?.onError?.();
});

jest.mock('@query', () => ({
  useLogin: () => ({
    mutate: mockLoginMutate,
    isPending: false,
  }),
}));

jest.mock('@components', () => {
  // Jest mock factories can't safely capture out-of-scope imports; require inside the factory.
  const React = require('react');
  return {
    Text: (props: any) => React.createElement('Text', props, props.children),
    Input: (props: any) => React.createElement('Input', props),
    Button: (props: any) => React.createElement('Button', props),
  };
});

describe('AuthScreen - shared credentials error', () => {
  test('clears error styling on BOTH inputs when user edits either field', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(<AuthScreen />);
    });

    const getLoginInput = () => tree!.root.findByProps({ label: 'Логин' });
    const getPasswordInput = () => tree!.root.findByProps({ label: 'Пароль' });
    const getSignInButton = () => tree!.root.findByProps({ title: 'Войти' });

    await ReactTestRenderer.act(async () => {
      getLoginInput().props.onChangeText('user@example.com');
      getPasswordInput().props.onChangeText('pass');
    });

    expect(getSignInButton().props.disabled).toBe(false);

    // Simulate "invalid credentials" from the server.
    await ReactTestRenderer.act(async () => {
      getSignInButton().props.onPress();
    });

    expect(getLoginInput().props.state).toBe('error');
    expect(getPasswordInput().props.state).toBe('error');
    expect(getPasswordInput().props.errorMessage).toBe('Неверный логин или пароль');

    // User corrects only login field -> both borders must clear.
    await ReactTestRenderer.act(async () => {
      getLoginInput().props.onChangeText('user2@example.com');
    });

    expect(getLoginInput().props.state).toBe('completed');
    expect(getPasswordInput().props.state).toBe('completed');
    expect(getPasswordInput().props.errorMessage).toBeUndefined();
    expect(getSignInButton().props.disabled).toBe(false);

    // Now simulate another invalid credentials error and correct only password field.
    await ReactTestRenderer.act(async () => {
      getSignInButton().props.onPress();
    });

    await ReactTestRenderer.act(async () => {
      getPasswordInput().props.onChangeText('pass2');
    });

    expect(getLoginInput().props.state).toBe('completed');
    expect(getPasswordInput().props.state).toBe('completed');
    expect(getPasswordInput().props.errorMessage).toBeUndefined();
    expect(getSignInButton().props.disabled).toBe(false);
  });
});

