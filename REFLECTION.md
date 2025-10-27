# Reflection (300–500 words)

**Third‑party API challenges.** The trickiest part was delivering a consistent experience across native and web while keeping API keys secure. The OpenWeatherMap integration required careful separation of concerns: the client requests weather via our Firebase Functions proxy, which adds the API key server‑side and normalizes the response. This removed key leakage in browser devtools and prevented misuse if the web bundle is inspected.

**API key security & Functions.** I used Firebase Functions config (`functions:config:set owm.key=...`) so secrets never live in source control. The proxy endpoint validates input, rate‑limits (via Express middleware), and returns only the fields the app needs. In development, the local emulator reproduces the same shape and CORS policy as production, so no code changes are needed between environments—just a different base URL.

**Improvements with more time.** I would: (1) add offline caching for last‑known weather and tiles; (2) integrate background tasks to refresh location/weather periodically; (3) expand E2E tests using Detox and Playwright for camera and web QR flows; (4) add a Mapbox implementation across all platforms to unify style/theming; and (5) polish accessibility (screen reader labels, focus traps on web modals).

**Device hardware surprises.** Camera and barcode scanning behavior differs subtly between devices and browsers. Permissions are asynchronous and sometimes denied on the first attempt; introducing a `PermissionGate` component with clear, recoverable states made UX smoother. On web, not all browsers expose identical camera APIs; providing a “Choose image from files” fallback ensured that users could still complete QR workflows if live scanning was unavailable.

Overall, the app demonstrates secure third‑party integration, device features, and a cross‑platform architecture that keeps parity between mobile and web while respecting each platform’s constraints.
