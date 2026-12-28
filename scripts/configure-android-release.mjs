import fs from 'node:fs';

const gradlePath = 'android/app/build.gradle';
const manifestPath = 'android/app/src/main/AndroidManifest.xml';

let gradle = fs.readFileSync(gradlePath, 'utf8');
if (!gradle.includes('signingConfigs')) {
  gradle = gradle.replace(/\n\s*buildTypes\s*\{/, `\n    signingConfigs {\n        release {\n            storeFile file(System.getenv('ANDROID_KEYSTORE_FILE') ?: 'release-keystore.jks')\n            storePassword System.getenv('ANDROID_KEYSTORE_PASSWORD')\n            keyAlias System.getenv('ANDROID_KEY_ALIAS')\n            keyPassword System.getenv('ANDROID_KEY_PASSWORD')\n        }\n    }\n\n    buildTypes {`);
}
if (!gradle.includes('signingConfig signingConfigs.release')) {
  gradle = gradle.replace(/release\s*\{[\s\S]*?\n\s*\}/, `release {\n            signingConfig signingConfigs.release\n            minifyEnabled false\n        }`);
}
if (!gradle.includes('signingConfig signingConfigs.release')) throw new Error('Could not configure Android release build type');
fs.writeFileSync(gradlePath, gradle);

let manifest = fs.readFileSync(manifestPath, 'utf8');
if (!/<application\b/.test(manifest)) throw new Error('Android application element not found');
manifest = manifest.replace(/<application\b([^>]*)>/, (full, attrs) => {
  const next = attrs.replace(/\s+android:debuggable="[^"]*"/g, '').replace(/\s+android:allowBackup="[^"]*"/g, '');
  return '<application' + next + ' android:debuggable="false" android:allowBackup="false">';
});
fs.writeFileSync(manifestPath, manifest);
