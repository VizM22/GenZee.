// Order list: items are kept in the visitor's browser, then sent as one WhatsApp message.
(function () {
  var KEY = "genzee_order_list";
  var WA = document.body.dataset.wa;
  var BIZ = document.body.dataset.biz;

  var drawer = document.getElementById("drawer");
  var scrim = document.getElementById("scrim");
  var linesEl = document.getElementById("lines");
  var emptyEl = document.getElementById("empty");
  var footEl = document.getElementById("drawer-foot");
  var totalEl = document.getElementById("total");
  var countEl = document.getElementById("cart-count");
  var openBtn = document.getElementById("open-cart");
  var lastFocus = null;

  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function money(n) { return "Rs " + Number(n).toLocaleString("en-US"); }
  function total() { return cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0); }

  function render() {
    linesEl.innerHTML = "";
    cart.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "line";

      var name = document.createElement("span");
      name.className = "line-name";
      name.textContent = item.name;

      var price = document.createElement("span");
      price.className = "line-price";
      price.textContent = money(item.price * item.qty);

      var qty = document.createElement("span");
      qty.className = "qty";
      var minus = btn("-", "Remove one " + item.name, function () { change(item.id, -1); });
      var num = document.createElement("span");
      num.textContent = item.qty;
      var plus = btn("+", "Add one " + item.name, function () { change(item.id, 1); });
      qty.append(minus, num, plus);

      var rm = document.createElement("button");
      rm.type = "button"; rm.className = "remove"; rm.textContent = "Remove";
      rm.addEventListener("click", function () { remove(item.id); });

      li.append(name, price, qty, rm);
      linesEl.appendChild(li);
    });

    var n = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    countEl.textContent = n;
    totalEl.textContent = money(total());
    emptyEl.hidden = cart.length > 0;
    footEl.hidden = cart.length === 0;
  }

  function btn(label, aria, fn) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = label; b.setAttribute("aria-label", aria);
    b.addEventListener("click", fn);
    return b;
  }

  function add(id, name, price) {
    var found = cart.find(function (i) { return i.id === id; });
    if (found) found.qty += 1; else cart.push({ id: id, name: name, price: Number(price), qty: 1 });
    save(); render();
  }
  function change(id, d) {
    var item = cart.find(function (i) { return i.id === id; });
    if (!item) return;
    item.qty += d;
    if (item.qty <= 0) return remove(id);
    save(); render();
  }
  function remove(id) {
    cart = cart.filter(function (i) { return i.id !== id; });
    save(); render();
  }

  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    scrim.hidden = false;
    document.getElementById("close-cart").focus();
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    scrim.hidden = true;
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll(".add-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      add(b.dataset.id, b.dataset.name, b.dataset.price);
      var old = b.textContent;
      b.textContent = "Added";
      b.classList.add("added");
      setTimeout(function () { b.textContent = old; b.classList.remove("added"); }, 1200);
    });
  });

  openBtn.addEventListener("click", openDrawer);
  document.getElementById("close-cart").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
  });

  document.getElementById("send-order").addEventListener("click", function () {
    if (!cart.length) return;
    var name = document.getElementById("cust-name").value.trim();
    var addr = document.getElementById("cust-addr").value.trim();
    var lines = cart.map(function (i) {
      return "- " + i.qty + " x " + i.name + " (" + money(i.price) + " each)";
    });
    var msg = "Hello " + BIZ + ", I would like to order:\n" + lines.join("\n") +
      "\nTotal: " + money(total()) +
      (name ? "\nName: " + name : "") +
      (addr ? "\nDelivery address: " + addr : "");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  render();
})();
