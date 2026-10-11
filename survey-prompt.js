/* Post-midterm survey prompt: a small card on the deck and login pages, shown until the person finishes the survey.
   "Later" hides it for a day. Stored under "bu111survey*" so account sync and logout leave it alone. */
(function(){
  if (location.pathname.indexOf("/survey") === 0) return;
  var ls = {
    get: function(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
    set: function(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
  };
  if (ls.get("bu111survey") === "done") return;
  var snooze = Number(ls.get("bu111survey-later") || 0);
  if (snooze && Date.now() - snooze < 864e5) return;

  function css(){
    var s = document.createElement("style");
    s.textContent =
      ".svp{position:fixed;z-index:9999;right:20px;bottom:20px;width:min(360px,calc(100vw - 32px));background:var(--surface,#fff);color:var(--ink,#1f1a2b);" +
      "border:1px solid var(--rule,#e3dfea);border-radius:16px;padding:18px 18px 16px;box-shadow:0 22px 50px -24px rgba(40,20,70,.55);" +
      "font-family:var(--display,'Familjen Grotesk',Arial,sans-serif);font-size:14.5px;line-height:1.45;transform:translateY(16px);opacity:0;transition:transform .25s ease,opacity .25s ease}" +
      ".svp.in{transform:none;opacity:1}" +
      ".svp .k{font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--accent,#4f2683)}" +
      ".svp h3{margin:4px 0 6px;font-size:18px;line-height:1.2}" +
      ".svp p{margin:0 0 10px;color:var(--muted,#6b6478)}" +
      ".svp .perk{display:block;background:var(--gold-soft,#fbf3dc);color:var(--ink,#1f1a2b);border-radius:10px;padding:9px 11px;font-size:13.5px;margin:0 0 14px}" +
      ".svp .row{display:flex;gap:8px}" +
      ".svp a.go{flex:1;text-align:center;text-decoration:none;font-weight:700;background:var(--accent,#4f2683);color:var(--surface,#fff);border-radius:9px;padding:11px}" +
      ".svp button{font:inherit;font-weight:600;border:1px solid var(--rule,#e3dfea);background:none;color:var(--ink,#1f1a2b);border-radius:9px;padding:10px 14px;cursor:pointer}" +
      ".svp .x{position:absolute;top:8px;right:8px;border:0;padding:6px 9px;color:var(--muted,#6b6478);font-size:18px;line-height:1}" +
      "@media (max-width:520px){.svp{right:16px;left:16px;bottom:16px;width:auto}}";
    document.head.appendChild(s);
  }

  function show(){
    if (document.querySelector(".svp")) return;
    css();
    var d = document.createElement("div");
    d.className = "svp"; d.setAttribute("role","dialog"); d.setAttribute("aria-label","Midterm survey");
    d.innerHTML =
      '<button class="x" type="button" aria-label="Close">×</button>' +
      '<span class="k">2-minute survey</span>' +
      '<h3>How did the deck help on the midterm?</h3>' +
      '<p>I\'d love to hear what helped and what didn\'t. I read every response, and each one helps make the final exam version even better.</p>' +
      '<span class="perk"><b>Finish it and get early access</b> to the BU111 final exam deck.</span>' +
      '<div class="row"><a class="go" href="/survey">Take the survey</a><button class="later" type="button">Later</button></div>';
    document.body.appendChild(d);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ d.classList.add("in"); }); });
    function later(){ ls.set("bu111survey-later", String(Date.now())); d.classList.remove("in"); setTimeout(function(){ d.remove(); }, 260); }
    d.querySelector(".later").onclick = later;
    d.querySelector(".x").onclick = later;
  }

  function start(){
    // Signed-in people who already answered on another device: check once, quietly.
    fetch("/api/survey", { credentials: "same-origin", cache: "no-store" })
      .then(function(r){ return r.ok ? r.json() : {}; })
      .then(function(j){ if (j && j.done) { ls.set("bu111survey","done"); return; } setTimeout(show, 2500); })
      .catch(function(){ setTimeout(show, 2500); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
