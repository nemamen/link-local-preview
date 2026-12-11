(function () {
  var data = window.LINK_LOCAL || { markets: [], projects: [] };
  var markets = data.markets;
  var projects = data.projects;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function detail(p) {
    return [p.type, p.size].filter(Boolean).join(" · ");
  }

  // Counts in the strip under the hero
  var formats = {};
  var usedMarkets = {};
  projects.forEach(function (p) {
    if (p.type) formats[p.type] = true;
    usedMarkets[p.market] = true;
  });
  [["types", Object.keys(formats).length]].forEach(function (s) {
    var el = document.querySelector('[data-stat="' + s[0] + '"]');
    if (el) el.textContent = s[1];
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Map
  var mapEl = document.getElementById("map");
  if (mapEl && window.L) {
    var map = L.map(mapEl, { scrollWheelZoom: false });
    map.on("focus", function () { map.scrollWheelZoom.enable(); });
    map.on("blur", function () { map.scrollWheelZoom.disable(); });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Small yellow billboard on a single pole; the pole's foot sits on the exact location
    var billboard =
      '<svg viewBox="0 0 28 38" width="28" height="38" aria-hidden="true">' +
      '<rect x="12.5" y="15" width="3" height="20" fill="#0f1b2a"/>' +
      '<rect x="8" y="34" width="12" height="3" rx="1.5" fill="#0f1b2a"/>' +
      '<rect x="1.5" y="1.5" width="25" height="15" rx="2" fill="#f4b400" stroke="#0f1b2a" stroke-width="2.5"/>' +
      "</svg>";
    var pinIcon = L.divIcon({ className: "pin", html: billboard, iconSize: [28, 38], iconAnchor: [14, 37], popupAnchor: [0, -38] });

    var entries = projects.map(function (p) {
      var marker = L.marker([p.lat, p.lng], { icon: pinIcon, title: p.name, alt: p.name })
        .bindPopup('<div class="pop"><b>' + esc(p.name) + "</b><span>" + esc(p.city) + "</span>" + (detail(p) ? "<span>" + esc(detail(p)) + "</span>" : "") + "</div>");
      return { p: p, marker: marker, btn: null };
    });

    var tabsEl = document.getElementById("market-tabs");
    var listEl = document.getElementById("project-list");
    var current = "all";
    var activeEntry = null;

    function setActive(entry) {
      if (activeEntry) {
        activeEntry.btn && activeEntry.btn.classList.remove("active");
        activeEntry.marker.getElement() && activeEntry.marker.getElement().classList.remove("active");
      }
      activeEntry = entry;
      if (entry) {
        entry.btn && entry.btn.classList.add("active");
        entry.marker.getElement() && entry.marker.getElement().classList.add("active");
      }
    }

    function show(marketId) {
      current = marketId;
      setActive(null);
      map.closePopup();
      listEl.innerHTML = "";
      var visible = [];
      entries.forEach(function (e) {
        var on = marketId === "all" || e.p.market === marketId;
        if (on) {
          e.marker.addTo(map);
          visible.push(e);
        } else {
          map.removeLayer(e.marker);
        }
      });
      visible.forEach(function (e) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.className = "item";
        b.innerHTML = "<b>" + esc(e.p.name) + "</b><small>" + esc(e.p.city) + (detail(e.p) ? " · " + esc(detail(e.p)) : "") + "</small>";
        b.addEventListener("click", function () {
          map.flyTo([e.p.lat, e.p.lng], Math.max(map.getZoom(), 16), { duration: 0.8 });
          e.marker.openPopup();
          setActive(e);
        });
        e.btn = b;
        li.appendChild(b);
        listEl.appendChild(li);
      });
      if (visible.length) {
        map.fitBounds(L.latLngBounds(visible.map(function (e) { return [e.p.lat, e.p.lng]; })), { padding: [48, 48], maxZoom: 14 });
      }
      Array.prototype.forEach.call(tabsEl.children, function (t) {
        t.setAttribute("aria-pressed", String(t.dataset.market === marketId));
      });
    }

    entries.forEach(function (e) {
      e.marker.on("click", function () { setActive(e); if (e.btn) e.btn.scrollIntoView({ block: "nearest" }); });
    });
    map.on("popupclose", function () { setActive(null); });

    var tabDefs = [{ id: "all", name: "All markets", n: projects.length }].concat(markets.map(function (m) {
      return { id: m.id, name: m.name, n: projects.filter(function (p) { return p.market === m.id; }).length };
    }));
    tabDefs.forEach(function (t) {
      if (t.n === 0 && t.id !== "all") return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab";
      btn.dataset.market = t.id;
      btn.innerHTML = esc(t.name) + '<span class="n">' + t.n + "</span>";
      btn.addEventListener("click", function () { show(t.id); });
      tabsEl.appendChild(btn);
    });

    show("all");
  }

  // Contact form: sends through Web3Forms, which emails each message to the site owner.
  // The access key is meant to be public; it can only deliver to the address it was made for.
  var FORM_KEY = "c89c7509-1e8d-489d-b993-14d494b788c1";
  var TO = "nema@linklocalsigns.com";
  // The phone number is kept in pieces and only put together when someone asks for it,
  // so robots that read the page's text never find a number. To change it, edit DIGITS.
  var DIGITS = ["510", "812", "3631"];
  function phone() {
    return { text: "(" + DIGITS[0] + ") " + DIGITS[1] + "-" + DIGITS[2], href: "tel:+1" + DIGITS.join("") };
  }
  var showPhone = document.getElementById("show-phone");
  if (showPhone) {
    showPhone.addEventListener("click", function (ev) {
      if (ev.defaultPrevented) return; // the live editor cancels clicks while you are editing text
      var p = phone();
      var link = document.createElement("a");
      link.href = p.href;
      link.textContent = p.text;
      link.className = "phone-number";
      showPhone.replaceWith(link);
      link.focus();
    });
  }
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  if (form) {
    var button = form.querySelector('button[type="submit"]');
    var f = form.elements;
    var intro = note.textContent;
    var warned = false;
    var required = [f.name, f.email, f.phone, f.interest];

    function filled(el) {
      var v = el.value.trim();
      if (el.type === "email") return /^\S+@\S+\.\S+$/.test(v);
      if (el.type === "tel") return v.replace(/\D/g, "").length >= 10;
      return v !== "";
    }
    // Keep Send grey until the starred fields are done
    function refresh() {
      required.forEach(function (el) { if (filled(el)) el.classList.remove("bad"); });
      var ready = required.every(filled);
      button.setAttribute("aria-disabled", String(!ready));
      if (ready && warned) { note.textContent = intro; warned = false; }
    }
    form.addEventListener("input", refresh);
    form.addEventListener("change", refresh);
    window.addEventListener("pageshow", refresh); // browsers can restore typed values on Back
    refresh();

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var bad = false;
      required.forEach(function (el) {
        var ok = filled(el);
        el.classList.toggle("bad", !ok);
        if (!ok) bad = true;
      });
      if (bad) {
        note.textContent = "Please fill in the starred fields, with a valid email and a 10-digit phone number.";
        warned = true;
        return;
      }
      var data = {
        access_key: FORM_KEY,
        subject: "Link Local inquiry from " + f.name.value.trim(),
        from_name: "Link Local website",
        name: f.name.value.trim(),
        email: f.email.value.trim(), // Web3Forms uses this as the reply-to address
        phone: f.phone.value.trim(),
        "Interested in": f.interest.options[f.interest.selectedIndex].text
      };
      if (f.property.value.trim()) data["Property"] = f.property.value.trim();
      if (f.message.value.trim()) data.message = f.message.value.trim();
      if (f.botcheck.checked) data.botcheck = true; // hidden box only spam robots tick

      var label = button.textContent;
      button.disabled = true;
      button.textContent = "Sending…";
      note.classList.remove("sent", "failed");
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res.success) throw new Error(res.message);
          note.textContent = "Thanks, your message was sent. I'll reply personally.";
          note.classList.add("sent");
          form.reset();
          refresh();
        })
        .catch(function () {
          // Keep what they typed, and give them another way through
          note.textContent = "Sorry, that didn't send. Please email " + TO + " or call " + phone().text + ".";
          note.classList.add("failed");
        })
        .then(function () {
          button.disabled = false;
          button.textContent = label;
        });
    });
  }
})();
