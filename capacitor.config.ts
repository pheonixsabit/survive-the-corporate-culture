import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.bdcorp.survive',
  appName: 'Survive the Corporate Culture',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    webContentsDebuggingEnabled: false,
  },
  cordova: {
    accessOrigins: ['https://localhost'],
  },
};

export default config;
