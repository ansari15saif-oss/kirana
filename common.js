import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as fs from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyClJzxGscWuvxAQgxaP1CJ9XAhEECwGfjk",
  authDomain: "kirana-istore.firebaseapp.com",
  projectId: "kirana-istore",
  storageBucket: "kirana-istore.firebasestorage.app",
  messagingSenderId: "12718672967",
  appId: "1:12718672967:web:1bac3807624f597e257562"
};

export const db = fs.getFirestore(initializeApp(firebaseConfig));
export { fs };

// ====== Yahan apni settings badlo ======
export const SHOP_WA = "919851527096";                 // dukaan ka WhatsApp number
export const NTFY_TOPIC = "kirana-istore-x7k2q9m4";    // notification ka secret naam
export const ADMIN_PIN = "1234";                       // admin panel ka PIN - zaroor badlo
// =======================================

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const rs = n => "₹" + (Math.round(n * 100) / 100);
export const tenDigit = v => String(v).replace(/\D/g, "").slice(-10);

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
