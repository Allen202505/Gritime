import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.timegrid.app',
  appName: '时间格子',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
