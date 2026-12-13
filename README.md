# Bushra Botanica website

A simple, fast website that works on phones, tablets and computers. No special software is needed: it is plain HTML, CSS and JavaScript.

**To preview:** double-click `index.html`. It opens in your browser.

## What's on the site

- **Home / hero**: bottles, tagline, "Shop" button
- **Our Story**: Mariam Fatima and Maimuna Gauher, the family's Unani, Ayurvedic and herbal heritage, and "age-old learnings, improved with modern technology"
- **The Shampoo**: Hibiscus & 20 Botanicals Herbal Shampoo, free-from list, how to use
- **Botanicals**: all 20 herbs by their everyday names, plus "Other ingredients" (same as the label)
- **Shop**: 100 ml (₹199) and 200 ml (₹349), a cart, and checkout
- **Contact**: inquiry form (orders, reseller, bulk, feedback), phone, address, social media icons
- **policies.html**: Shipping, Returns & Refunds, Privacy, Terms. Razorpay asks for these pages before it activates your account. **Please read and adjust the timelines (packing, delivery, refund days) before going live.**

## Everyday changes: edit `js/config.js` only

Open `js/config.js` in Notepad. Everything you're likely to change is there:

| What | Setting |
|---|---|
| Instagram, Facebook, YouTube links | `social` |
| Email address | `email` |
| Prices, launch offer (e.g. 179 / 299) | `products` → `price` (keep `mrp` as printed MRP) |
| Delivery message | `deliveryNote` |
| Razorpay payment link | `razorpayPaymentPage` |
| Inquiry form email delivery | `web3formsKey` or `formspreeEndpoint` |

An empty social link is simply hidden. Right now only WhatsApp shows.

## How orders and payments work (3 stages)

1. **Now (nothing to set up):** the customer fills the cart and delivery details, then the order opens in WhatsApp to +91 92480 11000, ready to send. You confirm and share UPI / bank details.
2. **Soon (no programming):** open a Razorpay account (razorpay.com) with your PAN, bank account and this website's link. Create a **Payment Page** in the Razorpay dashboard, then paste its link into `razorpayPaymentPage`. Checkout will then open the Razorpay page (UPI, cards, net banking, wallets) and also send the order details on WhatsApp.
3. **Full e-commerce (later):** host the site on Netlify, add your Razorpay **Key ID** and **Key Secret** as Netlify environment variables, and set `razorpayKeyId` (the public Key ID only) and `createOrderUrl: "/.netlify/functions/create-order"` in `config.js`. The ready-made server code is in `netlify/functions/create-order.js`. Customers then pay inside the site. If prices change, update them in both `config.js` and that file. **Never put the Key Secret in `config.js`.**

When the product range grows, moving to Shopify or WooCommerce (both work with Razorpay) is the natural next step. The design and text here can be carried over.

## Inquiry form

Until a form service is set, pressing **Send inquiry** opens WhatsApp with the message filled in. To receive inquiries by email instead:

- **Web3Forms** (free): go to web3forms.com, enter your email, and you get an access key by email. Paste it into `web3formsKey`.
- or **Formspree** (free plan): create a form at formspree.io and paste its URL into `formspreeEndpoint`.

## Putting it online (free hosting)

- **Netlify** (recommended, needed for stage 3): sign up at netlify.com, then drag and drop this `Website` folder onto the "Deploy" area. You get a free `something.netlify.app` address straight away.
- Buy a domain (e.g. `bushrabotanica.in` or `.com`) from GoDaddy, Hostinger, Namecheap etc. and connect it in Netlify under "Domain settings".

## Before going live, please check

- Is +91 92480 11000 on WhatsApp? Orders and inquiries go there.
- PIN 500048 (Attapur) in the address
- Policy timelines in `policies.html`
- The product photos are digital mockups of the label. Replace `assets/bottle-100ml.jpg`, `assets/bottle-200ml.jpg` and `assets/bottles-hero.jpg` with real photos (same file names) once the bottles are printed.

## Files

```
index.html          main page
policies.html       shipping, returns, privacy, terms
css/style.css       design (colours, fonts, layout)
js/config.js        your settings  ← edit this
js/main.js          cart, checkout, form (no need to edit)
assets/             logo and bottle images
netlify/functions/  Razorpay order server, for stage 3
```

Colours: forest green #1F3B2D, hibiscus maroon #8E1B2E, antique gold #B88A3E, sage #7C9A7E, cream #F7F1E5. Fonts: Cormorant Garamond and Josefin Sans (Google Fonts).
