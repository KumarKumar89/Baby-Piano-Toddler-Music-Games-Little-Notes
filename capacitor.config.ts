import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kumarkumar89.littlenotes',
  // Keep the Android launcher label concise; the full product title is used in web/store-facing metadata.\n  appName: 'Little Notes',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;