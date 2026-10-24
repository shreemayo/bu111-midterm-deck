
/* Study Deck website layer for MATH 137: checks the session, loads saved progress, then starts the deck.
   The deck reads window.M137_HOST to save progress to the person's Study Deck account.
   Same contract as /math135: GET /api/me?course=math137, PUT /api/progress?course=math137 with {data:{s,t,sum}}. */
(function(){
  var NEXT = "/math137";
  var ls = {
    get: function(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
    set: function(k,v){ try { localStorage.setItem(k,v); } catch(e){} },
    del: function(k){ try { localStorage.removeItem(k); } catch(e){} }
  };
  var esc = function(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); };
  var user = null, state = "ok", retry = null, last = null;

  function setState(s){
    state = s;
    var el = document.querySelector("#acctSlot .sync");
    if (el) { el.className = "sync " + s; el.textContent = s === "ok" ? "Saved" : s === "busy" ? "Saving…" : "Not saved, retrying"; }
  }
  // Saves one progress document ({s, t, sum}) for this course. Failed saves retry every 15 s with the newest copy.
  function put(doc, keep){
    last = doc; clearTimeout(retry); retry = null;
    var body = JSON.stringify({ data: doc });
    setState("busy");
    return fetch("/api/progress?course=math137", {
      method: "PUT", headers: { "content-type": "application/json" }, body: body,
      credentials: "same-origin", keepalive: !!keep && body.length < 60000
    }).then(function(r){
      if (r.status === 401) { location.replace("/login?next=" + NEXT); throw { code: "unauthenticated" }; }
      if (!r.ok) throw { code: "unavailable" };
      setState("ok");
    }, function(){ throw { code: "unavailable" }; })
    .catch(function(e){
      if (e && e.code === "unavailable") { setState("err"); retry = setTimeout(function(){ if (last) put(last).catch(function(){}); }, 15000); }
      throw e;
    });
  }

  function renderChip(){
    var slot = document.getElementById("acctSlot"); if (!slot) return;
    if (user) {
      slot.innerHTML = '<a class="btn" href="/courses">All courses</a><span><b>' + esc(user.name) + '</b></span><span class="sync ok">Saved</span><button class="btn" type="button" id="logoutBtn">Log out</button>';
      setState(state);
      document.getElementById("logoutBtn").onclick = function(){
        var b = this; b.disabled = true; b.textContent = "Logging out…";
        try { if (typeof flush === "function") flush(); } catch(e){}
        fetch("/api/logout", { method: "POST", credentials: "same-origin" }).catch(function(){}).then(function(){
          ls.del("m137deck.v1"); ls.del("m137-uid"); location.replace("/login");
        });
      };
    } else {
      slot.innerHTML = '<a class="btn" href="/courses">All courses</a><span>Guest</span><a class="btn" href="/login?next=' + NEXT + '#signup">Log in or sign up</a>';
    }
  }

  function start(){
    var s = document.createElement("script");
    s.textContent = document.getElementById("appCode").textContent;
    document.body.appendChild(s);
    document.documentElement.classList.remove("gate");
    renderChip();
  }

  (async function boot(){
    var r = null;
    try { r = await fetch("/api/me?course=math137", { credentials: "same-origin", cache: "no-store" }); } catch(e){}
    if (r && r.status === 401 && !ls.get("sd-guest") && !ls.get("bu111-guest")) { location.replace("/login?next=" + NEXT); return; }
    var remote = null;
    if (r && r.ok) {
      var me = await r.json(); user = me.user;
      // A different person logged in on this browser: start from their saved copy, not the last person's.
      var prev = ls.get("m137-uid"); if (prev && prev !== user.id) ls.del("m137deck.v1");
      ls.set("m137-uid", user.id);
      remote = me.data && me.data.s ? me.data : null;
    }
    window.M137_HOST = { user: user, remote: remote, offline: !r || (!r.ok && r.status !== 401), set: put };
    start();
  })();
})();
