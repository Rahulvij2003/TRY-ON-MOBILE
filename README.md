# Try Karo mobile app

Android and iOS app made with React Native CLI. It shows the Try Karo website in one full-screen
WebView, so it uses the same frontend, backend, accounts and data. A change to the website
appears in the app without a new app release.

The app is for shops (owner, manager, counter staff, and their mirror) and normal users. It opens at
`/me`, which has a link to the shop sign-in. The landing page and the super admin panel are only on the
website: the app skips the first, and signs a super admin out with a message.

## Set the website address

Edit `src/config.ts`:

| Name | Used by | Value |
|---|---|---|
| `DEVELOPMENT_URL` | Debug builds | `http://localhost:5173` (`./run.sh` in try-karo-platform) |
| `PRODUCTION_URL` | Release builds | Your live address. It must be HTTPS, or the camera is blocked |

## Run it

Start the website first (`./run.sh` in try-karo-platform). Then, in this folder:

```sh
npm install
npm start                          # keep this open

npm run android                    # emulator, or a phone connected by USB

cd ios && pod install && cd ..     # first time, and after adding a native package
npm run ios                        # simulator
```

`npm run android` also runs `adb reverse`, so `localhost` on the phone reaches this computer. With
more than one device connected, run `adb -s <device> reverse tcp:5173 tcp:5173` yourself.

**On a real iPhone** `localhost` is the phone itself, so set `DEVELOPMENT_URL` to an HTTPS address
that reaches your computer (a tunnel such as cloudflared or ngrok) or to your live site. The iOS
simulator only shows a test picture for the camera: test live try-on on a real iPhone.

## Release

1. Set `PRODUCTION_URL`.
2. **Android:** create a keystore and use it for `release` in `android/app/build.gradle`. It now uses the
   debug key, which Google Play refuses ([guide](https://reactnative.dev/docs/signed-apk-android)).
   Then `cd android && ./gradlew bundleRelease`.
3. **iOS:** open `ios/TryKaro.xcworkspace`, choose your team under Signing & Capabilities, then
   Product > Archive.

Raise `versionCode` / `versionName` (Android) and Build / Version (Xcode) for each release. The app
id is `com.trykaro.app` on both; it can't be changed after the first store release.

## What the app adds to the website

- **Camera:** asks for the phone's permission once.
- **Locked try-on mode (`/kiosk`):** hides the system bars and turns off the back button and back
  swipe until staff enter the passcode. An app can't block the Home gesture: for a shop device also use
  Android screen pinning or iOS Guided Access.
- **Downloads:** Android saves to the gallery ("Try Karo" folder); iOS opens the share sheet.
- **Links to other sites and WhatsApp** open in their own app.
- **No connection:** a "Try again" screen.

## Files

- `App.tsx` the WebView screen
- `src/config.ts` website address
- `src/responsive.ts` phone and tablet layout for the mirror and photo screens. It finds parts of the page by
  their inline styles, so check these screens in the app after redesigning them on the website
- `src/appLayout.ts` bottom tabs and profile circle on small screens, the owner's AI try-ons card, and hiding the daily limit controls
  (only the super admin sets limits). Check it after changing the dashboard tabs on the website
- `src/bridge.ts` script added to the page, and the messages it sends
- `src/saveFile.ts` saving photos and videos
- `src/links.ts` which links stay in the app

Checks: `npm test`, `npm run lint`, `npx tsc --noEmit`.
