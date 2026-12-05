/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Leafole Browser default preferences (M0/M1).
// Keep this file limited to Leafole product defaults.

// Native vertical tabs (existing Firefox sidebar revamp infrastructure).
pref("sidebar.revamp", true);
pref("sidebar.verticalTabs", true);
pref("sidebar.visibility", "always-show");

// Privacy-respecting defaults: no Leafole telemetry.
pref("datareporting.healthreport.uploadEnabled", false);
pref("datareporting.policy.dataSubmissionEnabled", false);
pref("toolkit.telemetry.reportingpolicy.firstRun", false);
pref("browser.discovery.enabled", false);

// Remove Mozilla promotional section from settings.
pref("browser.preferences.moreFromMozilla", false);

// Disable Mozilla account / Firefox Sync integration.
pref("identity.fxaccounts.enabled", false);
pref("identity.fxaccounts.autoconfig.uri", "");
pref("services.sync.engine.prefs", false);
pref("services.sync.engine.addons", false);
pref("services.sync.engine.bookmarks", false);
pref("services.sync.engine.history", false);
pref("services.sync.engine.tabs", false);
pref("services.sync.engine.passwords", false);
pref("services.sync.engine.creditcards", false);
pref("services.sync.engine.addresses", false);

// Disable Mozilla/Firefox automatic update checks and background updater.
pref("app.update.enabled", false);
pref("app.update.auto", false);
pref("app.update.staging.enabled", false);
pref("app.update.service.enabled", false);
pref("app.update.silent", false);
pref("app.update.checkInstallTime", false);
pref("app.update.background.scheduling.enabled", false);
pref("app.update.url.manual", "https://leafole.dev");

// No sponsored/promotional content injected by Leafole.
pref("browser.newtabpage.activity-stream.showSponsored", false);
pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
