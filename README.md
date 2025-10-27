# ConnectedServicesApp — Setup & Testing Instructions

> Starter scaffold generated to meet the Module 3.8 requirements. You will still need to run `npm install`,
> create your Firebase project, configure Functions, and set your API keys in Firebase Functions config.

## Prereqs
- Node 18+ and npm 9+
- Expo CLI: `npm i -g expo`
- Firebase CLI: `npm i -g firebase-tools` (login with `firebase login`)

## 1) Install & Run (Client)
```bash
cd ConnectedServicesApp
npm install
npx expo prebuild --platform android,ios --clean # optional if you plan to build native
npm run dev
```
Open in Expo Go (mobile) and on Web: it will open http://localhost:8081 (Expo) and http://localhost:8081 for web dev server.

## 2) Configure Firebase (Project & Web SDK)
- Create a Firebase project at https://console.firebase.google.com
- Enable Authentication (Email/Password), Firestore, and Functions
- Create a Web App and copy your config into `ConnectedServicesApp/services/firebase.ts` (`firebaseConfig`)

## 3) Backend (Firebase Functions)
```bash
cd ../functions
npm install
firebase init functions # choose TypeScript, ESLint, use existing folder
# Set your OpenWeather key in functions config
firebase functions:config:set owm.key="YOUR_OPENWEATHER_KEY"
# Deploy or run locally:
npm run serve   # local emulators
npm run deploy  # deploy to Firebase
```
The Functions expose:
- `GET /api/weather?lat=..&lon=..` — Secure weather proxy (no key in client)
- `POST /api/echo` — Example secure echo

Update the `BASE_URL` in `ConnectedServicesApp/services/api.ts` after deploy or when using emulator.

## 4) Map Provider
- Native (iOS/Android): `react-native-maps`
- Web fallback: a lightweight interactive map via `pigeon-maps` with the same coords

## 5) QR + Camera
- Uses `expo-camera` and `expo-barcode-scanner` (works on mobile; on web we use `BarcodeScanner` from `expo-barcode-scanner` which supports modern browsers).
- Gallery selection uses `expo-image-picker` on mobile, `<input type="file">` on web.

## 6) Styling
- NativeWind + Tailwind. Edit `tailwind.config.js` and `global.css` to adjust tokens.

## 7) Env & Keys
- **Never** put OpenWeather keys in the client. All weather requests go through Firebase Functions.

## 8) Testing Notes
- Test on at least one mobile device (Expo Go) and web
- Take the required screenshots and drop them in `/screenshots`

## Scripts
- Client: `npm run dev`, `npm run web`, `npm run ios`, `npm run android`, `npm run typecheck`
- Functions: `npm run serve`, `npm run deploy`, `npm run lint`

