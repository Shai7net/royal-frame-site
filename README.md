# Royal Frame website

Public static website for Royal Frame, including the product home page, support information,
privacy policy, terms of use and account-deletion instructions.

Live site: <https://shai7net.github.io/royal-frame-site/>

Microsoft Store fields:

- Website: <https://shai7net.github.io/royal-frame-site/>
- Support contact: <https://shai7net.github.io/royal-frame-site/support.html>
- Privacy policy: <https://shai7net.github.io/royal-frame-site/privacy.html>

The static site is served directly by GitHub Pages from the `main` branch root, with no build step,
first-party cookies or analytics. The optional concept film loads YouTube's privacy-enhanced player
only on request. Without JavaScript the same link opens the film on YouTube.

## Download destinations

The home-page download center deliberately presents four device choices while keeping the actual
distribution model accurate:

- Windows uses the latest public `RoyalFrameSetup.exe` release.
- Apple opens the installable web controller at <https://royal-frame-remote.web.app>; there is no
  native App Store build yet.
- Android phone/tablet and Android TV have separate instruction cards but use the same Play package,
  `net.shai7.royalframe`.
- Since 2026-12-13 the app is public on Google Play, so both Android cards and the QR
  (`assets/qr-google-play.svg`) open the public store page. The TV instructions use Google Play's
  remote-device picker so nobody types URLs with a TV remote. The old tester QR and `is.gd/royalframe`
  (which still redirects to the testing opt-in) are no longer used on the site.

## Local preview

Serve this directory with any static HTTP server and open `index.html`. Do not rely on `file://`
for final verification because browser behavior differs from a real origin.

Run `python tools/check_site.py` to check local links and the device destinations. Test the
homepage in both directions, including the gallery, motion control, QR code and four guides.
The hero clock uses the visitor's device time. The photos and frames are examples and do not
connect to a household.

## Homepage assets

The gallery uses WebP copies of five Android frame overlays and the app icon. The opening
mountain lake is AI-generated for this site. The other four photos come from the app's
sample collection on Unsplash, in file-number order
[Adam Vradenburg](https://unsplash.com/photos/GA09PKfRIQY),
[Sean Oulashin](https://unsplash.com/photos/KMn4VEeEPR8),
[MIO ITO](https://unsplash.com/photos/tYNLwRxFsQc) and
[Lukasz Szmigiel](https://unsplash.com/photos/ps2daRcXYes).
The walkthrough uses the 2026-12-21 Android tablet screenshots with sample data.
Heebo is served locally under the [SIL Open Font License](assets/Heebo-OFL.txt).

The owner-supplied blue-on-gold glass icon is `assets/royal-mark.webp`. The message walkthrough uses
Android's original open and closed scroll artwork. It runs locally, once when visible,
with pause, replay and manual steps. Reduced-motion preferences disable automatic playback.
The chat directory approvals are based on the owner's confirmation on December 22, 2026.
The site links to the connection guide until exact directory listing URLs are available.

ChatGPT/OpenAI and Claude marks are provided by
[Lobe Icons](https://github.com/lobehub/lobe-icons) under the included
[MIT license](assets/lobe-icons-LICENSE).

## Public contact

Royal Frame is developed and operated by Shai Tiri and distributed under the HayotzerAI brand.
Support and privacy requests use `royalframe.net@gmail.com`.
