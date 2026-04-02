declare module 'react-native-config' {
  type EnvConfig = {
    API_URL?: string;
  };

  const Config: EnvConfig;
  export default Config;
}

