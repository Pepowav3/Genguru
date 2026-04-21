import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.genguru.app',
  appName: 'Genguru',
  webDir: 'dist',
  android: {
    backgroundColor: '#07040f',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
  },
};

export default config;
