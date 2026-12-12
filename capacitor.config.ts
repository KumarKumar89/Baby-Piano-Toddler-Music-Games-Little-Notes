import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kumarkumar89.littlenotes',
  appName: 'Little Notes',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;