title: M6 · Monetize & deploy
### Monetization
**Ads** (AdMob: banner, interstitial, rewarded) · **IAP** (consumable / non-consumable) · **Subscriptions** (recurring) · **Paid app** · **Freemium** · **Sponsorship/affiliate**. Packages: `google_mobile_ads`, `in_app_purchase`.

### Google Play
unique `applicationId` + version → upload **keystore** → sign (`key.properties`) → `flutter build appbundle` → Play Console (developer account, store listing, content rating, privacy policy) → upload AAB (testing → production) → review → publish. Updates: bump `versionCode`.

### App Store
Mac + Xcode + Apple Developer Program → bundle ID, signing, icons → `flutter build ipa` → App Store Connect record (metadata, screenshots) → upload (Organizer/Transporter) → **TestFlight** → submit for **App Review** → release.

| | Play | App Store |
| :--- | :--- | :--- |
| Fee | one-time | yearly |
| Artefact | `.aab`/`.apk` | `.ipa` |
| Build on | any OS | Mac only |
