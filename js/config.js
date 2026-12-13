/* =========================================================
   BUSHRA BOTANICA · SITE SETTINGS
   This is the only file you need to edit for everyday changes.
   Leave a value as "" (empty) if you don't have it yet.
   ========================================================= */
window.BB_CONFIG = {

  /* Contact ------------------------------------------------ */
  phoneDisplay: "+91 92480 11000",
  phoneIntl: "919248011000",        // digits only, used for WhatsApp + call links
  email: "",                         // e.g. "hello@bushrabotanica.in"
  address: "Sabri Heights, Akbar Hills, Attapur, Hyderabad 500048",

  /* Social media: paste full profile links ------------------ */
  social: {
    instagram: "",                   // e.g. "https://instagram.com/bushrabotanica"
    facebook:  "",
    youtube:   "",
    whatsapp:  "https://wa.me/919248011000"
  },

  /* Products ------------------------------------------------ */
  // price = what the customer pays now. mrp = printed MRP.
  // For the launch offer set price to 179 / 299; after the offer set price = mrp.
  products: [
    { id: "hibiscus-100", name: "Hibiscus & 20 Botanicals Herbal Shampoo", size: "100 ml",
      mrp: 199, price: 199, image: "assets/bottle-100ml.jpg", note: "Trial size",
      paymentLink: "" },             // optional Razorpay Payment Link / Payment Page for this item
    { id: "hibiscus-200", name: "Hibiscus & 20 Botanicals Herbal Shampoo", size: "200 ml",
      mrp: 349, price: 349, image: "assets/bottle-200ml.jpg", note: "Best value",
      paymentLink: "" }
  ],
  deliveryNote: "Delivery across Hyderabad. Delivery charges, if any, are confirmed with your order.",

  /* Payments ------------------------------------------------- */
  // OPTION 1 (works without a server): one Razorpay Payment Page where the
  // customer enters the amount / picks items. Paste its link here.
  razorpayPaymentPage: "",           // e.g. "https://pages.razorpay.com/bushrabotanica"
  // OPTION 2 (later, full e-commerce): Razorpay Checkout needs a small server
  // that creates an order. Put that server's URL and your PUBLIC key id here.
  razorpayKeyId: "",                 // e.g. "rzp_live_xxxxxxxx" (never put the secret here)
  createOrderUrl: "",                // e.g. "https://api.bushrabotanica.in/create-order"
  // If none of the above is filled, orders are sent to WhatsApp instead.

  /* Inquiry form --------------------------------------------- */
  // Free form services: Web3Forms (web3forms.com) or Formspree (formspree.io).
  // Web3Forms: put the access key below. Formspree: put the full endpoint URL.
  web3formsKey: "",
  formspreeEndpoint: "",             // e.g. "https://formspree.io/f/abcdwxyz"
  // If neither is set, the form opens WhatsApp with the message filled in.
};
