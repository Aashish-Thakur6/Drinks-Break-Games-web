/* Drinks Break Games: one wallet for every sport.
   Each game keeps its own settings and unlocks, but coins live here (localStorage "dbg_wallet"),
   so coins won in volleyball can buy a cricket board and the other way round. */
(function () {
  var K = 'dbg_wallet';
  function rd() { try { return JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { return null; } }
  function wr(v) { try { localStorage.setItem(K, JSON.stringify(v)); } catch (e) {} }
  var w = rd();
  if (!w) {
    // first run of the collection: pool the coins each game had saved on its own
    var c = 0;
    ['cf_save', 'dbb', 'dbv'].forEach(function (k) {
      try { var s = JSON.parse(localStorage.getItem(k) || 'null'); if (s && s.coins > 0) c += Math.floor(s.coins); } catch (e) {}
    });
    w = { coins: c, pooled: c, daily: '' };
    wr(w);
  }
  function get() { var v = rd(); if (v) w = v; return w.coins | 0; }
  function set(n) { w = rd() || w; w.coins = Math.max(0, Math.floor(n) || 0); wr(w); }
  window.DBG = {
    coins: get,
    add: function (n) { set(get() + n); return get(); },
    spend: function (n) { if (get() < n) return false; set(get() - n); return true; },
    // make obj.coins read and write the shared wallet (left out of the game's own save)
    bind: function (o) { Object.defineProperty(o, 'coins', { get: get, set: set, enumerable: false, configurable: true }); return o; },
    wallet: function () { return rd() || w; },
    patch: function (x) { w = rd() || w; for (var k in x) w[k] = x[k]; wr(w); }
  };
})();
