/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Leafole Browser branding-specific prefs.

pref("startup.homepage_override_url", "");
pref("startup.homepage_welcome_url", "about:welcome");
pref("startup.homepage_welcome_url.additional", "");

// Interval: 24 hours (kept; update mechanism not configured for Leafole yet)
pref("app.update.interval", 86400);
pref("app.update.promptWaitTime", 86400);
pref("app.update.url.manual", "https://github.com/leafole/leafole-browser/releases");
pref("app.update.url.details", "https://github.com/leafole/leafole-browser/releases");
pref("app.update.checkInstallTime.days", 2);
pref("app.update.badgeWaitTime", 0);

// Number of usages of the web console before paste is enabled.
pref("devtools.selfxss.count", 5);
