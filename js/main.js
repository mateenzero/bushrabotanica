/* Bushra Botanica · site behaviour */
(function () {
  "use strict";
  var C = window.BB_CONFIG || {};
  var $ = function (s) { return document.querySelector(s); };
  var rupee = function (n) { return "₹" + Number(n).toLocaleString("en-IN"); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var wa = function (text) { return "https://wa.me/" + C.phoneIntl + "?text=" + encodeURIComponent(text); };

  /* ---------- menu ---------- */
  var nav = $("#nav"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- herbs ---------- */
  var herbs = [
    ["Hibiscus", "Softness and shine", true], ["Amla", "Scalp care"], ["Reetha", "Natural gentle cleanser"],
    ["Shikakai", "Mild traditional cleanser"], ["Bhringraj", "Classic scalp-care herb"], ["Kalonji", "Nourishing black seed"],
    ["Alsi (Flaxseed)", "Softening seed gel"], ["Aloe Vera Gel", "Soothing moisture"], ["Baal Chhad", "Fragrant root, scalp care"],
    ["Ratanjot", "Traditional root herb"], ["Methi Dana", "Softness and slip"], ["Onion", "Traditional hair care"],
    ["Nagarmotha", "Fragrant root"], ["Mehndi Leaves", "Conditions the hair"], ["Rosemary Leaves", "Fresh, invigorating"],
    ["Davana", "Natural floral scent"], ["Neem Leaves", "Clean, fresh scalp"], ["Curry Leaves", "Traditional hair care"],
    ["Glycerin", "Plant-derived moisture"], ["Vitamin E", "Natural antioxidant care"]
  ];
  $("#herbGrid").innerHTML = herbs.map(function (h, i) {
    return '<li class="herb' + (h[2] ? " hero-herb" : "") + '"><span class="herb-num">' + (i + 1) +
      '</span><div><h3>' + h[0] + "</h3><p>" + h[1] + "</p></div></li>";
  }).join("");

  /* ---------- contact + socials ---------- */
  var phone = $("#phoneLink");
  phone.textContent = C.phoneDisplay; phone.href = "tel:+" + C.phoneIntl;
  $("#addressText").textContent = C.address;
  if (C.email) { $("#emailRow").hidden = false; $("#emailLink").textContent = C.email; $("#emailLink").href = "mailto:" + C.email; }
  $("#year").textContent = new Date().getFullYear();

  var icons = {
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21.4 8c-.1-1.6-.4-3-1.6-4.2S17.2 2.3 15.6 2.2C14 2.1 10 2.1 8.4 2.2 6.8 2.3 5.4 2.6 4.2 3.8S2.7 6.4 2.6 8C2.5 9.6 2.5 14.4 2.6 16c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 5.6.1 7.2 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4 0-8Zm-2.1 9.8a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.6.4s-4.4.1-5.6-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.6s-.1-4.4.4-5.6a3.2 3.2 0 0 1 1.8-1.8c1.3-.5 4.3-.4 5.6-.4s4.4-.1 5.6.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.6s.1 4.4-.4 5.6Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><path d="M14 8.5V6.7c0-.8.2-1.2 1.4-1.2H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.6v3.4h2.7V22H14v-10.1h2.7l.4-3.4H14Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.9 3-5.9 3Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.8a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm0-21.6A11.8 11.8 0 0 0 1.9 17.9L.2 24l6.3-1.7A11.8 11.8 0 1 0 12 .2Z"/></svg>'
  };
  var labels = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", whatsapp: "WhatsApp" };
  var socialHtml = Object.keys(icons).filter(function (k) { return C.social && C.social[k]; }).map(function (k) {
    return '<a href="' + esc(C.social[k]) + '" target="_blank" rel="noopener" aria-label="' + labels[k] + '" title="' + labels[k] + '">' + icons[k] + "</a>";
  }).join("");
  $("#socials").innerHTML = socialHtml;
  $("#socialsFooter").innerHTML = socialHtml;

  /* ---------- shop ---------- */
  var products = C.products || [];
  var byId = {}; products.forEach(function (p) { byId[p.id] = p; });
  $("#deliveryNote").textContent = C.deliveryNote || "";
  $("#shopGrid").innerHTML = products.map(function (p) {
    var mrp = p.price < p.mrp ? "<s>" + rupee(p.mrp) + "</s>" : "";
    return '<article class="card"><div class="card-img"><img src="' + p.image + '" alt="' + esc(p.name + " " + p.size) + '" loading="lazy">' +
      (p.note ? '<span class="card-badge">' + esc(p.note) + "</span>" : "") + '</div><div class="card-body">' +
      '<span class="card-size">' + esc(p.size) + "</span><h3>" + esc(p.name) + "</h3>" +
      '<div class="price">' + rupee(p.price) + mrp + "<small>MRP incl. of all taxes</small></div>" +
      '<button class="btn btn-primary btn-block" data-add="' + p.id + '">Add to cart</button></div></article>';
  }).join("");

  /* ---------- cart ---------- */
  var KEY = "bb_cart_v1", cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (id) { if (!byId[id]) delete cart[id]; });
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  var count = function () { return Object.keys(cart).reduce(function (s, id) { return s + cart[id]; }, 0); };
  var total = function () { return Object.keys(cart).reduce(function (s, id) { return s + cart[id] * byId[id].price; }, 0); };

  var drawer = $("#cart"), overlay = $("#overlay");
  function openCart() { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; document.body.style.overflow = "hidden"; }
  function closeCart() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; document.body.style.overflow = ""; }
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

  var toastT;
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2200); }

  function render() {
    var ids = Object.keys(cart);
    var n = count(), cc = $("#cartCount");
    cc.textContent = n; cc.classList.toggle("zero", n === 0);
    $("#cartEmpty").hidden = ids.length > 0;
    $("#checkoutForm").hidden = ids.length === 0;
    $("#cartItems").innerHTML = ids.map(function (id) {
      var p = byId[id];
      return '<div class="cart-item"><img src="' + p.image + '" alt=""><div><div class="ci-name">' + esc(p.name) + '</div><div class="ci-meta">' + esc(p.size) + " · " + rupee(p.price) +
        '</div><div class="qty"><button data-dec="' + id + '" aria-label="Less">−</button><span>' + cart[id] + '</span><button data-inc="' + id + '" aria-label="More">+</button></div>' +
        '<button class="remove" data-rm="' + id + '">Remove</button></div><div class="ci-price">' + rupee(cart[id] * p.price) + "</div></div>";
    }).join("");
    $("#cartTotal").textContent = rupee(total());
    $("#payBtn").textContent = payMode() === "whatsapp" ? "Place order on WhatsApp" : "Pay " + rupee(total());
    $("#checkoutNote").textContent = (C.deliveryNote || "") + (payMode() === "whatsapp" ? " We'll confirm your order and share payment details (UPI / bank) on WhatsApp." : "");
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-add],[data-inc],[data-dec],[data-rm]");
    if (!t) return;
    var d = t.dataset;
    if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; toast("Added to cart"); }
    if (d.inc) cart[d.inc]++;
    if (d.dec) { cart[d.dec]--; if (cart[d.dec] < 1) delete cart[d.dec]; }
    if (d.rm) delete cart[d.rm];
    save(); render();
    if (d.add) openCart();
  });

  /* ---------- checkout ---------- */
  function payMode() {
    if (C.razorpayKeyId && C.createOrderUrl) return "razorpay";
    if (C.razorpayPaymentPage) return "paymentpage";
    return "whatsapp";
  }
  function orderText(c) {
    var lines = Object.keys(cart).map(function (id) { var p = byId[id]; return "• " + p.name + " " + p.size + " x " + cart[id] + " = " + rupee(cart[id] * p.price); });
    return "Hello Bushra Botanica, I'd like to order:\n" + lines.join("\n") + "\nTotal: " + rupee(total()) +
      "\n\nName: " + c.name + "\nPhone: " + c.phone + "\nAddress: " + c.address + "\nPIN: " + c.pin;
  }
  function validate(form) {
    var ok = true;
    Array.prototype.forEach.call(form.querySelectorAll("[required]"), function (el) {
      var bad = !el.value.trim() || (el.type === "tel" && el.value.replace(/\D/g, "").length < 10) ||
        (el.name === "pin" && !/^\d{6}$/.test(el.value.trim())) || (el.type === "email" && el.value && !/^\S+@\S+\.\S+$/.test(el.value));
      el.classList.toggle("invalid", bad); if (bad) ok = false;
    });
    var em = form.querySelector('input[type="email"]');
    if (em && em.value && !/^\S+@\S+\.\S+$/.test(em.value)) { em.classList.add("invalid"); ok = false; }
    return ok;
  }
  function loadScript(src) {
    return new Promise(function (res, rej) { var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }

  $("#checkoutForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, st = $("#checkoutStatus");
    st.className = "form-status"; st.textContent = "";
    if (!validate(f)) { st.className = "form-status err"; st.textContent = "Please fill in all delivery details (10-digit phone, 6-digit PIN)."; return; }
    var c = { name: f.name.value.trim(), phone: f.phone.value.trim(), address: f.address.value.trim(), pin: f.pin.value.trim() };
    var mode = payMode();

    if (mode === "whatsapp") { window.open(wa(orderText(c)), "_blank", "noopener"); st.className = "form-status ok"; st.textContent = "WhatsApp opened with your order. Please press send."; return; }
    if (mode === "paymentpage") { window.open(C.razorpayPaymentPage, "_blank", "noopener"); window.open(wa(orderText(c)), "_blank", "noopener"); return; }

    // Full Razorpay Checkout via your order server
    var btn = $("#payBtn"); btn.disabled = true;
    var items = Object.keys(cart).map(function (id) { return { id: id, qty: cart[id] }; });
    fetch(C.createOrderUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: items, customer: c }) })
      .then(function (r) { if (!r.ok) throw new Error("order"); return r.json(); })
      .then(function (order) {
        return loadScript("https://checkout.razorpay.com/v1/checkout.js").then(function () {
          var rzp = new window.Razorpay({
            key: C.razorpayKeyId, order_id: order.id, amount: order.amount, currency: order.currency || "INR",
            name: "Bushra Botanica", description: "Herbal shampoo order", image: "assets/logo-icon.png",
            prefill: { name: c.name, contact: c.phone }, notes: { address: c.address + " " + c.pin },
            theme: { color: "#1F3B2D" },
            handler: function (resp) {
              cart = {}; save(); render();
              st.className = "form-status ok"; st.textContent = "Payment received, thank you! Payment ID: " + resp.razorpay_payment_id;
            },
            modal: { ondismiss: function () { btn.disabled = false; } }
          });
          rzp.on("payment.failed", function () { st.className = "form-status err"; st.textContent = "Payment failed. Please try again or order on WhatsApp."; });
          rzp.open();
        });
      })
      .catch(function () { st.className = "form-status err"; st.textContent = "Couldn't start payment. Please try again, or order on WhatsApp."; })
      .then(function () { btn.disabled = false; });
  });

  /* ---------- inquiry ---------- */
  $("#inquiryForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, st = $("#formStatus");
    st.className = "form-status"; st.textContent = "";
    if (f.botcheck.checked) return;
    if (!validate(f)) { st.className = "form-status err"; st.textContent = "Please add your name, a 10-digit phone number and a message."; return; }
    var data = { name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), topic: f.topic.value, message: f.message.value.trim() };
    var done = function () { st.className = "form-status ok"; st.textContent = "Thank you! We'll get back to you soon."; f.reset(); };
    var fail = function () { st.className = "form-status err"; st.textContent = "Sorry, that didn't send. Please call or WhatsApp us instead."; };

    var req = null;
    if (C.web3formsKey) {
      req = fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.assign({ access_key: C.web3formsKey, subject: "Website inquiry: " + data.topic, from_name: "Bushra Botanica website" }, data)) });
    } else if (C.formspreeEndpoint) {
      req = fetch(C.formspreeEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
    }
    if (!req) {
      window.open(wa("Hello Bushra Botanica,\nTopic: " + data.topic + "\n" + data.message + "\n\n" + data.name + " · " + data.phone + (data.email ? " · " + data.email : "")), "_blank", "noopener");
      st.className = "form-status ok"; st.textContent = "WhatsApp opened with your message. Please press send.";
      return;
    }
    var btn = f.querySelector("button"); btn.disabled = true;
    req.then(function (r) { r.ok ? done() : fail(); }).catch(fail).then(function () { btn.disabled = false; });
  });

  render();
})();
