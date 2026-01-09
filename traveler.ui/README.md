# Setup

### Install Ionic CLI
npm i -g @ionic/cli

### Install Android Studio and Android SDK
add ADB path (AppData\Local\Android\Sdk\platform-tools) to path environment variable

**Build on Android**: <br>
ionic build --prod --source-map<br>
npx cap copy<br>
npx cap sync android

**Run directly**:<br>
ionic capacitor run android -l --external

**Generate icons from logo file**:<br>
npx @capacitor/assets generate --iconBackgroundColor '#6c63ff'

Proxy localhost: 
go to skd home platform tools: C:\Users\{username}\AppData\Local\Android\Sdk\platform-tools<br>
adb reverse tcp:8100 tcp:8100

