# Pro eFootball

An original, mobile-first community app prototype for weekly update notices, monthly rankings, top-five awards, profile settings, and a local admin publishing demo. It is not affiliated with Konami or eFootball™ and does not include their game, assets, or services.

## Run locally

Serve this folder over HTTP (service workers do not work from `file://`):

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser. On Android or iOS, use the browser's **Add to Home Screen** option to install the PWA.

## Prototype behavior and limitations

- Sign-in is local demo state; there are no accounts or authentication.
- The 1 GB mobile-data question is a reminder only. The app cannot verify carrier purchases, enforce a data plan, or transfer earnings to the admin.
- The admin demo publishes update notices to the current device only. It does not build or distribute app releases.
- Rankings and scores are sample data. The top five are marked for monthly awards, but no real match results or award delivery are connected.
- Profile, settings, and update state are stored in browser local storage. Clearing site data resets the demo.

A production launch needs a secure backend for accounts, admin authorization, weekly release delivery, trusted ranking data, and award operations. Carrier data purchases are handled by mobile operators; they are not app revenue.
