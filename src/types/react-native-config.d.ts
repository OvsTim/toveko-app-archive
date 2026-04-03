declare module 'react-native-config' {
  type EnvConfig = {
    API_URL?: string;
    APP_ENV?: string;
  };

  const Config: EnvConfig;
  export default Config;
}

