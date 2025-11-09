import axios from 'axios';

// const token =
//   'Bearer A21AAKNMEnFviDiym4p6dBiSpc2cpYepVvoXLV3KotwL1ce6JKvNtRlXXH2W1rIfoyS2enwEgFQqqpgdKtLZYvYtCrBSC7-ng';
// const myHeaders = new Headers();
// myHeaders.append('Content-Type', 'application/json');
// myHeaders.append('Authorization', token);

// const raw = JSON.stringify({
//   "intent": "CAPTURE",
//   "purchase_units": [
//     {
//       "amount": {
//         "currency_code": "USD",
//         "value": "500"
//       }
//     }
//   ],
//   "application_context": {
//     "landing_page": "NO_PREFERENCE",
//     "shipping_preference": "GET_FROM_FILE",
//     "user_action": "CONTINUE",
//     "return_url": "https://jinboli.com/success",
//     "cancel_url": "https://example.com/cancel"
//   }
// });

// const requestOptions = {
//   method: "POST",
//   headers: myHeaders,
//   body: raw,
//   redirect: "follow"
// };

// fetch("https://api-m.sandbox.paypal.com/v2/checkout/orders", requestOptions)
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const requestOptions = {
//   method: 'GET',
//   headers: myHeaders,
//   redirect: 'follow',
// };

// fetch(
//   'https://api-m.sandbox.paypal.com/v2/checkout/orders/555798374M8631209',
//   requestOptions
// )
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const requestOptions = {
//   method: 'POST',
//   headers: myHeaders,
//   redirect: 'follow',
// };

// fetch(
//   'https://api-m.sandbox.paypal.com/v2/checkout/orders/555798374M8631209/capture',
//   requestOptions
// )
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));
// const myHeaders = new Headers();
// myHeaders.append("Content-Type", "application/json");
// myHeaders.append("Authorization", "Bearer <access_token>");

// const requestOptions = {
//   method: 'GET',
//   headers: myHeaders,
//   redirect: 'follow',
// };

// fetch(
//   'https://api-m.sandbox.paypal.com/v2/payments/captures/1MW54000AF115225P',
//   requestOptions
// )
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const requestOptions = {
//   method: 'POST',
//   headers: myHeaders,
//   redirect: 'follow',
// };

// fetch(
//   'https://api-m.sandbox.paypal.com/v2/payments/captures/1MW54000AF115225P/refund',
//   requestOptions
// )
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const myHeaders = new Headers();
// myHeaders.append("Content-Type", "application/json");
// myHeaders.append("Authorization", "Bearer <access_token>");

// const raw = JSON.stringify({
//   "intent": "AUTHORIZE",
//   "purchase_units": [
//     {
//       "amount": {
//         "currency_code": "USD",
//         "value": "20"
//       }
//     }
//   ],
//   "application_context": {
//     "landing_page": "NO_PREFERENCE",
//     "shipping_preference": "GET_FROM_FILE",
//     "user_action": "CONTINUE",
//     "return_url": "http://www.example.com,success.html",
//     "cancel_url": "http://www.example.com/cacel.html"
//   }
// });

// const requestOptions = {
//   method: "POST",
//   headers: myHeaders,
//   body: raw,
//   redirect: "follow"
// };

// fetch("https://api-m.sandbox.paypal.com/v2/checkout/orders", requestOptions)
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const requestOptions = {
//   method: 'GET',
//   headers: myHeaders,
//   redirect: 'follow',
// };

// fetch(
//   'https://api-m.sandbox.paypal.com/v2/checkout/orders/1VP64266BL2018335',
//   requestOptions
// )
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// let config = {
//   method: 'post',
//   maxBodyLength: Infinity,
//   url: 'https://api-m.sandbox.paypal.com/v2/checkout/orders/1VP64266BL2018335/authorize',
//   headers: {
//     'Content-Type': 'application/json',
//     Authorization: token,
//   },
// };

// axios
//   .request(config)
//   .then((response) => {
//     console.log(JSON.stringify(response.data));
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// let data = JSON.stringify({
//   final_capture: true,
//   amount: {
//     value: '20',
//     currency_code: 'USD',
//   },
// });

// let config = {
//   method: 'post',
//   maxBodyLength: Infinity,
//   url: 'https://api-m.sandbox.paypal.com/v2/payments/authorizations/04W81113PL739342G/capture',
//   headers: {
//     'Content-Type': 'application/json',
//     Authorization: token,
//   },
//   data: data,
// };

// axios
//   .request(config)
//   .then((response) => {
//     console.log(JSON.stringify(response.data));
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// let data = JSON.stringify({
//   intent: 'CAPTURE',
//   purchase_units: [
//     {
//       amount: {
//         currency_code: 'USD',
//         value: '500',
//       },
//     },
//   ],
//   application_context: {
//     landing_page: 'NO_PREFERENCE',
//     shipping_preference: 'GET_FROM_FILE',
//     user_action: 'CONTINUE',
//     return_url: 'https://jinboli.com/success',
//     cancel_url: 'https://example.com/cancel',
//   },
// });

// let config = {
//   method: 'post',
//   maxBodyLength: Infinity,
//   url: 'https://api-m.sandbox.paypal.com/v2/checkout/orders',
//   headers: {
//     'Content-Type': 'application/json',
//     Authorization: token,
//   },
//   data: data,
// };

// axios
//   .request(config)
//   .then((response) => {
//     console.log(JSON.stringify(response.data));
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// let config = {
//   method: 'post',
//   maxBodyLength: Infinity,
//   url: 'https://api-m.sandbox.paypal.com/v2/checkout/orders/97258804HV438250W/authorize',
//   headers: {
//     'Content-Type': 'application/json',
//     'Authorization': token
//   }
// };

// axios.request(config)
// .then((response) => {
//   console.log(JSON.stringify(response.data));
// })
// .catch((error) => {
//   console.log(error);
// });

// const axios = require('axios');
let access_token =
  'A21AALuU364pSMzKtTfQPFqp8-gCroA97QZFv-EQ4_CMrL3UnfxbQ112SBgWeJJbj1RfejTL1f3Bl5x0csSLtqt_HTziuBS9A';
let data = JSON.stringify({
  intent: 'CAPTURE',
  purchase_units: [
    {
      amount: {
        currency_code: 'USD',
        value: '20.00',
      },
    },
  ],
  application_context: {
    landing_page: 'NO_PREFERENCE',
    shipping_preference: 'GET_FROM_FILE',
    user_action: 'CONTINUE',
    return_url: 'https://example.com/success',
    cancel_url: 'https://example.com/cancel',
  },
});

let config = {
  method: 'post',
  maxBodyLength: Infinity,
  url: 'https://api-m.sandbox.paypal.com/v2/checkout/orders',
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + access_token,
  },
  data: data,
};

axios
  .request(config)
  .then((response) => {
    console.log(JSON.stringify(response.data));
  })
  .catch((error) => {
    console.log(error);
  });
