/**
 * Tracking Parameter Persistence
 * Preserves query-string tracking params (utm_*, gclid, _ms, etc.)
 * across internal navigation by rewriting same-origin links.
 */
(function () {
  'use strict';

  function getCurrentParamsString() {
    return window.location.search ? window.location.search.substring(1) : '';
  }

  function isInternalLink(url) {
    return url.hostname === window.location.hostname;
  }

  function shouldSkipHref(href) {
    if (!href) return true;
    var lower = href.trim().toLowerCase();
    return (
      lower.indexOf('mailto:') === 0 ||
      lower.indexOf('tel:') === 0 ||
      lower.indexOf('#') === 0 ||
      lower.indexOf('javascript:') === 0
    );
  }

  // Merge tracking params into a target URL without overwriting params the
  // link/URL already explicitly defines.
  function mergeParamsIntoUrl(url, paramsString) {
    paramsString = paramsString || getCurrentParamsString();
    if (!paramsString) return url;

    var target;
    try {
      target = new URL(url, window.location.href);
    } catch (e) {
      return url;
    }
    if (!isInternalLink(target)) return url;

    var existing = new URLSearchParams(target.search);
    var incoming = new URLSearchParams(paramsString);
    incoming.forEach(function (value, key) {
      if (!existing.has(key)) {
        existing.set(key, value);
      }
    });
    target.search = existing.toString();
    return target.toString();
  }

  function rewriteLinks(root) {
    var currentParams = getCurrentParamsString();
    if (!currentParams) return;

    var scope = root || document;
    var links = scope.querySelectorAll('a[href]');

    links.forEach(function (link) {
      var rawHref = link.getAttribute('href');
      if (shouldSkipHref(rawHref)) return;

      var newHref = mergeParamsIntoUrl(link.href, currentParams);
      if (newHref !== link.href) {
        link.href = newHref;
      }
    });
  }

  function init() {
    rewriteLinks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Catch links injected after initial load (e.g. via AJAX menus,
  // popups, cookie banners, lazily-rendered components).
  var observer = new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var added = mutations[i].addedNodes;
      for (var j = 0; j < added.length; j++) {
        var node = added[j];
        if (node.nodeType === 1) {
          rewriteLinks(node.parentNode || document);
        }
      }
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  // Expose for use by other inline scripts (e.g. custom JS-driven redirects
  // on "Get a quote" buttons) that need to append params manually.
  window.mergeParamsIntoUrl = mergeParamsIntoUrl;
})();