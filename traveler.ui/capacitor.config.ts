import type {CapacitorConfig} from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.traveler.app',
  appName: 'Traveler App',
  webDir: 'www',
  plugins: {
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
  },
  server: {
    url: "http://localhost:8100",
    cleartext: true
  },
  android: {
    buildOptions: {
      releaseType: 'APK',
      keystorePath: 'C:\\Users\\mihal\\Desktop\\app-keystore.jks',
      keystorePassword: 'appkey',
      keystoreAlias: 'key0',
      keystoreAliasPassword: 'appkey'
    }
  }
};

export default config;
