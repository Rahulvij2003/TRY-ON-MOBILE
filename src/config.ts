/**
 * The web app shown inside the mobile app.
 *
 * PRODUCTION_URL: your live HTTPS address, used by release builds, e.g. 'https://app.trykaro.com'.
 * Give the final address (after any redirect, with or without www): other hosts open in the browser.
 */
export const PRODUCTION_URL: string = '';

/**
 * Used by debug builds. 5173 is `./run.sh` in try-karo-platform, 8000 is `./run.sh prod`.
 * Keep `localhost`: WebViews allow the camera only on localhost or HTTPS.
 * For a real iPhone, use an HTTPS tunnel address here.
 */
export const DEVELOPMENT_URL: string = 'http://localhost:5173';

export const WEB_URL: string = (__DEV__ ? DEVELOPMENT_URL : PRODUCTION_URL).replace(/\/+$/, '');

/**
 * First page: sign-in for normal users, with a link to the shop sign-in. People who are already
 * signed in go straight to their own page (normal users) or the shop platform (owner, manager, staff).
 */
export const START_PATH = '/me';
