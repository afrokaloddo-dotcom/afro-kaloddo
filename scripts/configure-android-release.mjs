import fs from 'node:fs';

const gradlePath = 'android/app/build.gradle';
const manifestPath = 'android/app/src/main/AndroidManifest.xml';

let gradle = fs.readFileSync(gradlePath, 'utf8');
if (!gradle.includes('signingConfigs')) {
  gradle = gradle.replace(
    /\n\s*buildTypes\s*\{/,
    `
    signingConfigs {
        release {
            storeFile file(System.getenv('ANDROID_KEYSTORE_FILE') ?: 'release-keystore.jks')
            storePassword System.getenv('ANDROID_KEYSTORE_PASSWORD')
            keyAlias System.getenv('ANDROID_KEY_ALIAS')
            keyPassword System.getenv('ANDROID_KEY_PASSWORD')
        }
    }

    buildTypes {`
  );
}
gradle = gradle.replace(
  /release\s*\{[\s\S]*?\n\s*\}/,
  `release {
            signingConfig signingConfigs.release
            minifyEnabled false
        }`
);
fs.writeFileSync(gradlePath, gradle);

let manifest = fs.readFileSync(manifestPath, 'utf8');
if (!/<application\\b/.test(manifest)) throw new Error('Android application element not found');
manifest = manifest.replace(/<application\\b([^>]*)>/, (full, attrs) => {
  let next = attrs
    .replace(/\\s+android:debuggable="[^"]*"/g, '')
    .replace(/\\s+android:allowBackup="[^"]*"/g, '');
  return `<application${next} android:debuggable="false" android:allowBackup="false">`;
});
fs.writeFileSync(manifestPath, manifest);
