import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'ionic-crud',
  webDir: 'www',

  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,      // Show splash for 3 seconds
      launchAutoHide: true,          // Automatically hide after duration
      backgroundColor: '#ffffff',    // Background color
      androidScaleType: 'CENTER_CROP',
      showSpinner: true               // Only this spinner property is supported
      // spinnerStyle, androidSpinnerStyle, iosSpinnerStyle are removed
    }
  }
};

export default config;
