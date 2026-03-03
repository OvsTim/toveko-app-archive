import { useCallback } from 'react';
import { Linking } from 'react-native';

const SUPPORT_EMAIL = 'support@toweco.ru';

export interface RegisterController {
  requestAccess: () => void;
}

export function useRegisterController(): RegisterController {
  const requestAccess = useCallback(() => {
    Linking.openURL(`mailto:${SUPPORT_EMAIL}`);
  }, []);

  return { requestAccess };
}
