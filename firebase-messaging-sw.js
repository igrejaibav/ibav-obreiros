// Foreground notifications created by this app; Firebase handles background links.
self.addEventListener('notificationclick',e=>{const cat=e.notification.data?.ibavCat;if(!['escalas','trocas','indisponibilidades','comunicados'].includes(cat))return;e.stopImmediatePropagation();e.notification.close();const url=new URL('./?abrir='+cat,self.registration.scope).href;e.waitUntil(clients.openWindow(url));});
// No caching of authenticated responses or personal data.
importScripts('https://www.gstatic.com/firebasejs/12.6.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.6.0/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:'AIzaSyBqmlTL0yVvbs6p9fCbYvxNnLnFga8M9Dg',authDomain:'ibav-obreiros.firebaseapp.com',projectId:'ibav-obreiros',storageBucket:'ibav-obreiros.firebasestorage.app',messagingSenderId:'125065186233',appId:'1:125065186233:web:5516bdf11809b5ae1a0468'});
firebase.messaging();

// v0.18.2: os ícones e o conteúdo de segundo plano são fornecidos pelo payload FCM.
