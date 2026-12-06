/*******************************************************************
 * TFMRC Time Keeping — config.js
 * Fill in the PASTE_HERE values by following the setup guide.
 *******************************************************************/
window.TFMRC_CONFIG = {

  // 1) SAME values as config.js of the SOA portal (same Firebase project "tfmrc-soa").
  //    Copy the whole firebase: { ... } block from that file.
  firebase: {
    apiKey: 'AIzaSyCve0jQ9E05VJyXJ_6575hVBdZ9KwyBdYA',
    authDomain: 'tfmrc-soa.firebaseapp.com',
    projectId: 'tfmrc-soa',
    storageBucket: '',              // not used (receipts stay in Google Drive)
    messagingSenderId: '289999469103',
    appId: '1:289999469103:web:f13603180462f0157fa4da'
  },

  // 2) Time Keeping Apps Script ▸ Deploy ▸ New deployment ▸ Web app — the URL that ends with /exec
  bridgeUrl: 'https://script.google.com/macros/s/AKfycbwEO6MLPvrD4bpkZwNrk1yDbg4x_TbGh-zO9LnZ5J_VVx6eHkCphBUIZ3a1ebmc6CU/exec',

  // 3) Must be EXACTLY the same text as the BRIDGE_KEY script property in the Time Keeping Apps Script
  bridgeKey: 'yha5_iJumBNUlISlonu_67qICs2lGeLv'
};
