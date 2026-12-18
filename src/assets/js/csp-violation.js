/**
 * Content Security Policy violation reporting, sent to Plausible.
 *
 * The CSP header of the site is set at the edge (Cloudflare), so the theme
 * cannot name a report endpoint. Instead, the browser's `securitypolicyviolation`
 * event is caught on the page and sent through window.plausible (same
 * blue-bar proxy as every other event, already allowed by connect-src).
 *
 * Same event name and property names as the notes website, so one tool can
 * read both sites:
 *   csp_violation  props: directive, blocked, page, host
 *     directive  the effective directive, e.g. script-src-elem
 *     blocked    origin + path of the blocked address (no query, no fragment),
 *                the bare scheme (data, blob) or the keyword (inline, eval)
 *     page       path of the page (no query)
 *     host       production | preview
 *
 * Noise limits: browser-extension violations are ignored; one event per
 * directive + blocked per browser session (the page of the first one is sent); at most 5 events per page
 * view. Nothing is sent when Plausible is not loaded. Never throws.
 *
 * ES5 only: gulp-uglify chokes on ES6.
 */
(function () {
    'use strict';

    var EVENT = 'csp_violation';
    var MAX_PER_PAGE_VIEW = 5;
    var MAX_LENGTH = 300;
    var EXTENSION = /^(chrome|moz|safari|safari-web|ms-browser)-extension:/i;
    var KEYWORD = /^[a-z][a-z-]{0,39}$/;
    var sent = 0;
    var seen = {};

    function blockedOf(value) {
        value = String(value || '');
        if (KEYWORD.test(value)) {
            return value;
        }
        try {
            var url = new URL(value);
            var scheme = url.protocol.slice(0, -1);
            if (['http', 'https', 'ws', 'wss'].indexOf(scheme) === -1) {
                return KEYWORD.test(scheme) ? scheme : 'other';
            }
            return (url.origin + url.pathname).slice(0, MAX_LENGTH);
        } catch (e) {
            return 'other';
        }
    }

    function remembered(key) {
        // One event per session for the same violation; falls back to the
        // page view only when the storage is not available.
        try {
            var storageKey = 'csp_violation:' + key;
            if (window.sessionStorage.getItem(storageKey)) {
                return true;
            }
            window.sessionStorage.setItem(storageKey, '1');
        } catch (e) {
            /* storage blocked: the per page view limit still applies */
        }
        return false;
    }

    function onViolation(event) {
        try {
            if (typeof window.plausible !== 'function' || sent >= MAX_PER_PAGE_VIEW) {
                return;
            }
            if (EXTENSION.test(event.blockedURI || '') || EXTENSION.test(event.sourceFile || '')) {
                return;
            }
            var props = {
                directive: String(event.effectiveDirective || event.violatedDirective || '')
                    .split(' ')[0]
                    .slice(0, 40),
                blocked: blockedOf(event.blockedURI),
                page: location.pathname.slice(0, MAX_LENGTH),
                host: /(^|\.)dsebastien\.net$/.test(location.hostname) ? 'production' : 'preview'
            };
            var key = props.directive + '|' + props.blocked;
            if (!props.directive || seen[key] || remembered(key)) {
                return;
            }
            seen[key] = true;
            sent += 1;
            window.plausible(EVENT, { props: props });
        } catch (e) {
            /* reporting must never break the page */
        }
    }

    try {
        document.addEventListener('securitypolicyviolation', onViolation);
    } catch (e) {
        /* nothing to do */
    }
})();
