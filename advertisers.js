// Advertiser logos shown on the "Advertisers" section.
// To add one: drop the logo into the advertisers/ folder and add a line below.
//   client: true = shown first, in "Our clients" (in the order listed here).
//   feat: true   = shown large in "Tech & platforms".
//   neither      = goes in the "More advertisers" grid (sorted A to Z).
// Keep this file free of private notes. Everything here is public.
(function () {
  var ads = [
    // Our clients
    { name: "Anthropic", file: "anthropic.svg", client: true },
    { name: "SpaceX", file: "spacex.svg", client: true },
    { name: "Canva", file: "canva.svg", client: true },
    { name: "OpenAI", file: "openai.svg", client: true },
    { name: "DigitalOcean", file: "digitalocean.svg", client: true },
    { name: "CoreWeave", file: "coreweave.svg", client: true },
    { name: "Vanta", file: "vanta.svg", client: true },
    { name: "Figma", file: "figma.svg", client: true },
    { name: "Notion", file: "notion.svg", client: true },
    { name: "Salesforce", file: "salesforce.svg", client: true },
    { name: "Uber", file: "uber.svg", client: true },
    { name: "Lyft", file: "lyft.svg", client: true },
    { name: "Pinterest", file: "pinterest.svg", client: true },
    { name: "Block", file: "block.svg", client: true },
    { name: "Cloudflare", file: "cloudflare.svg", client: true },
    { name: "Twilio", file: "twilio.svg", client: true },
    { name: "Databricks", file: "databricks.svg", client: true },
    { name: "Instacart", file: "instacart.svg", client: true },
    { name: "Reddit", file: "reddit.svg", client: true },
    { name: "Discord", file: "discord.svg", client: true },
    { name: "Plaid", file: "plaid.svg", client: true },
    { name: "Okta", file: "okta.svg", client: true },
    { name: "Dropbox", file: "dropbox.svg", client: true },
    { name: "Rippling", file: "rippling.svg", client: true },

    // Tech & platforms (featured)
    { name: "Airbnb", file: "airbnb.png", feat: true },
    { name: "Amazon", file: "amazon.png", feat: true },
    { name: "Facebook", file: "facebook.png", feat: true },
    { name: "Samsung", file: "samsung.png", feat: true },
    { name: "DoorDash", file: "doordash.png", feat: true },
    { name: "Kalshi", file: "kalshi.png", feat: true },
    { name: "AT&T", file: "att.png", feat: true },
    { name: "T-Mobile", file: "tmobile.png", feat: true },
    { name: "Verizon", file: "verizon.png", feat: true },
    { name: "Stripe", file: "stripe.svg", feat: true },
    { name: "Netflix", file: "netflix.svg", feat: true },
    { name: "Apple TV", file: "appletv.svg", feat: true },

    // More advertisers
    { name: "2K", file: "2k.svg" },
    { name: "Baskin-Robbins", file: "baskinrobbins.svg" },
    { name: "Cartier", file: "cartier.svg" },
    { name: "FX", file: "fx.svg" },
    { name: "Jeep", file: "jeep.svg" },
    { name: "Kenneth Cole", file: "kennethcole.svg" },
    { name: "Lucid", file: "lucid.svg" },
    { name: "Michael Kors", file: "michaelkors.svg" },
    { name: "Postmates", file: "postmates.png" },
    { name: "Tudor", file: "tudor.svg" },
    { name: "Warner Bros.", file: "warnerbros.svg" },
    { name: "20th Century Fox", file: "20thcentury.png" },
    { name: "7-Eleven", file: "7eleven.png" },
    { name: "A&E", file: "ae.png" },
    { name: "Alaska Airlines", file: "alaska-airlines.png" },
    { name: "Allstate", file: "allstate.png" },
    { name: "Arizona State University", file: "asu.png" },
    { name: "bet365", file: "bet365.png" },
    { name: "Bud Light", file: "budlight.png" },
    { name: "Budweiser", file: "budweiser.png" },
    { name: "Captain Morgan", file: "captainmorgan.png" },
    { name: "CenturyLink", file: "centurylink.png" },
    { name: "Chevrolet", file: "chevy.png" },
    { name: "Chevron", file: "chevron.png" },
    { name: "Chipotle", file: "chipotle.png" },
    { name: "Circle K", file: "circlek.png" },
    { name: "Coca-Cola", file: "cocacola.png" },
    { name: "Coors Light", file: "coorslight.png" },
    { name: "Cox", file: "cox.png" },
    { name: "Cricket Wireless", file: "cricket.png" },
    { name: "Crown Royal", file: "crownroyal.png" },
    { name: "Disney", file: "disney.png" },
    { name: "Domino's", file: "dominos.png" },
    { name: "DraftKings", file: "draftkings.png" },
    { name: "Dunkin'", file: "dunkindonuts.png" },
    { name: "Emirates", file: "emirates.png" },
    { name: "Fanatics", file: "fanatics.png" },
    { name: "FanDuel", file: "fanduel.png" },
    { name: "GEICO", file: "geico.png" },
    { name: "Grand Canyon University", file: "grandcanyonuniversity.png" },
    { name: "HBO", file: "hbo.png" },
    { name: "Heineken", file: "heineken.png" },
    { name: "History", file: "history.png" },
    { name: "Honda", file: "honda.png" },
    { name: "Jack in the Box", file: "jackinthebox.png" },
    { name: "Lifetime", file: "lifetime.png" },
    { name: "McDonald's", file: "mcdonalds.png" },
    { name: "Michelob Ultra", file: "michelob-ultra.png" },
    { name: "MillerCoors", file: "millercoors.png" },
    { name: "Modelo", file: "modelo.png" },
    { name: "Nike", file: "nike.png" },
    { name: "Norwegian Cruise Line", file: "norwegian.png" },
    { name: "Paramount", file: "paramount.png" },
    { name: "Patrón", file: "patron.png" },
    { name: "Pepsi", file: "pepsi.png" },
    { name: "Red Bull", file: "redbull.png" },
    { name: "Rolex", file: "rolex.png" },
    { name: "Smirnoff", file: "smirnoff.png" },
    { name: "Target", file: "target.png" },
    { name: "The Home Depot", file: "home-depot.png" },
    { name: "University of Arizona", file: "universityofarizona.png" },
    { name: "Walmart", file: "walmart.png" }
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function tile(a) {
    return '<li class="ad"><img src="advertisers/' + esc(a.file) + '" alt="' + esc(a.name) +
      '" title="' + esc(a.name) + '" loading="lazy" decoding="async"></li>';
  }

  var clientEl = document.getElementById("ad-clients");
  var featEl = document.getElementById("ad-feat");
  var allEl = document.getElementById("ad-all");
  var section = document.getElementById("advertisers");

  if (!ads.length) {
    // Nothing to show: hide the section and its nav link.
    if (section) section.hidden = true;
    var link = document.querySelector('a[href="#advertisers"]');
    if (link) link.hidden = true;
    return;
  }

  var clients = ads.filter(function (a) { return a.client; });
  var feat = ads.filter(function (a) { return !a.client && a.feat; });
  var rest = ads.filter(function (a) { return !a.client && !a.feat; }).sort(function (a, b) {
    return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1;
  });
  if (clientEl) clientEl.innerHTML = clients.map(tile).join("");
  var clientGroup = document.getElementById("ad-clients-group");
  if (clientGroup) clientGroup.hidden = !clients.length;
  if (featEl) featEl.innerHTML = feat.map(tile).join("");
  if (allEl) allEl.innerHTML = rest.map(tile).join("");
})();
