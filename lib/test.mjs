import axios from 'axios';

// const myHeaders = new Headers();
// myHeaders.append('Content-Type', 'application/json');
// myHeaders.append(
//   'Authorization',
//   'Bearer A21AAJDbNLyqqa0fXqVoFfzfGV69dY_XTxUX34NXiJdOcmPKDWoS_Hu0xGPw-fWY-YRZ2oV4lefYobUesopTLU16XXwt-AggQ'
// );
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
//   'https://api-m.sandbox.paypal.com/v2/checkout/orders/9N2688704N950941L',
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
//   'https://api-m.sandbox.paypal.com/v2/checkout/orders/9N2688704N950941L/capture',
//   requestOptions
// )
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const requestOptions = {
//   method: 'GET',
//   headers: myHeaders,
//   redirect: 'follow',
// };

// fetch(
//   'https://api-m.sandbox.paypal.com/v2/payments/captures/3C389914DV6062137',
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
//   'https://api-m.sandbox.paypal.com/v2/payments/captures/3C389914DV6062137/refund',
//   requestOptions
// )
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const myHeaders = new Headers();
// myHeaders.append("Content-Type", "application/json");
// myHeaders.append("Authorization", "Bearer <access_token>");

// const raw = JSON.stringify({
//   intent: 'CAPTURE',
//   purchase_units: [
//     {
//       amount: {
//         currency_code: 'USD',
//         value: '20',
//       },
//     },
//   ],
//   application_context: {
//     landing_page: 'NO_PREFERENCE',
//     shipping_preference: 'GET_FROM_FILE',
//     user_action: 'CONTINUE',
//     return_url: 'http://www.example.com/success.html',
//     cancel_url: 'http://www.example.com/cancel.html',
//   },
// });

// const requestOptions = {
//   method: 'POST',
//   headers: myHeaders,
//   body: raw,
//   redirect: 'follow',
// };

// fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', requestOptions)
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const token =
//   'Bearer A21AAJDbNLyqqa0fXqVoFfzfGV69dY_XTxUX34NXiJdOcmPKDWoS_Hu0xGPw-fWY-YRZ2oV4lefYobUesopTLU16XXwt-AggQ';

// let config = {
//   method: 'post',
//   maxBodyLength: Infinity,
//   url: 'https://api-m.sandbox.paypal.com/v2/checkout/orders/7NS73634EU1122244/capture',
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

// const raw = JSON.stringify({
//   intent: 'AUTHORIZE',
//   purchase_units: [
//     {
//       amount: {
//         currency_code: 'USD',
//         value: '20',
//       },
//     },
//   ],
//   application_context: {
//     landing_page: 'NO_PREFERENCE',
//     shipping_preference: 'GET_FROM_FILE',
//     user_action: 'CONTINUE',
//     return_url: 'http://www.example.com/success.html',
//     cancel_url: 'http://www.example.com/cancel.html',
//   },
// });

// const requestOptions = {
//   method: 'POST',
//   headers: myHeaders,
//   body: raw,
//   redirect: 'follow',
// };

// fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', requestOptions)
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const requestOptions = {
//   method: "GET",
//   headers: myHeaders,
//   redirect: "follow"
// };

// fetch("https://api-m.sandbox.paypal.com/v2/checkout/orders/0FH21328K75110809", requestOptions)
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// let config = {
//   method: 'post',
//   maxBodyLength: Infinity,
//   url: 'https://api-m.sandbox.paypal.com/v2/checkout/orders/0FH21328K75110809/authorize',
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
//   url: 'https://api-m.sandbox.paypal.com/v2/payments/authorizations/0Y8871342V185521P/capture',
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
//   method: 'get',
//   maxBodyLength: Infinity,
//   url: 'https://api-m.sandbox.paypal.com/v2/checkout/orders/0FH21328K75110809',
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

// let config = {
//   method: 'post',
//   maxBodyLength: Infinity,
//   url: 'https://api-m.sandbox.paypal.com/v2/payments/captures/1YM19550LS035653L/refund',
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

//  let token = '';
// let config = {
//   method: 'post',
//   maxBodyLength: Infinity,
//   url: `https://api-m.sandbox.paypal.com/v2/checkout/orders/${token}/capture`,
//   headers: {
//     'Content-Type': 'application/json',
//     'Authorization': 'Bearer <access_token>'
//   }
// };

// axios.request(config)
// .then((response) => {
//   console.log(JSON.stringify(response.data));
// })
// .catch((error) => {
//   console.log(error);
// });
// // const axios = require('axios');
// let data = JSON.stringify({
//   intent: 'CAPTURE',
//   purchase_units: [
//     {
//       amount: {
//         value: '20',
//         currency_code: 'USD',
//         breakdown: {
//           item_total: {
//             currency_code: 'USD',
//             value: '20',
//           },
//         },
//       },
//       items: [
//         {
//           name: 'T-Shirt',
//           description: 'Super Fresh Shirt',
//           unit_amount: {
//             currency_code: 'USD',
//             value: '20.00',
//           },
//           quantity: '1',
//           category: 'PHYSICAL_GOODS',
//           sku: 'sku01',
//           image_url:
//             'https://example.com/static/images/items/1/tshirt_green.jpg',
//           url: 'https://example.com/url-to-the-item-being-purchased-1',
//           upc: {
//             type: 'UPC-A',
//             code: '123456789012',
//           },
//         },
//       ],
//     },
//   ],
//   payment_source: {
//     paypal: {
//       experience_context: {
//         payment_method_preference: 'IMMEDIATE_PAYMENT_REQUIRED',
//         landing_page: 'LOGIN',
//         shipping_preference: 'GET_FROM_FILE',
//         user_action: 'PAY_NOW',
//         return_url: 'https://example.com/returnUrl',
//         cancel_url: 'https://example.com/cancelUrl',
//       },
//     },
//   },
// });

// let config = {
//   method: 'post',
//   maxBodyLength: Infinity,
//   url: 'https://api-m.sandbox.paypal.com/v2/checkout/orders',
//   headers: {
//     'Content-Type': 'application/json',
//     Authorization:
//       'Bearer A21AALpj3yMl635GJ51--ESE8I4O-zRnuY9Gzkux8a2NRShMawm2XfxTm-cWPs7vamB8xO2u63XzjFQSHjlMUnuM14XqL559A',
//   },
//   data: data,
// };

// console.log('22', config);
// axios
//   .request(config)
//   .then((response) => {
//     console.log('333', response);

//     console.log(JSON.stringify(response.data));
//   })
//   .catch((error) => {
//     console.log('444', error.response.data.details[0].description);

//     console.log(error);
//   });
// const myHeaders = new Headers();
// myHeaders.append('Content-Type', 'application/json');
// myHeaders.append(
//   'Authorization',
//   'Bearer A21AALpj3yMl635GJ51--ESE8I4O-zRnuY9Gzkux8a2NRShMawm2XfxTm-cWPs7vamB8xO2u63XzjFQSHjlMUnuM14XqL559A'
// );

// const raw = JSON.stringify({
//   intent: 'AUTHORIZE',
//   purchase_units: [
//     {
//       amount: {
//         value: '20',
//         currency_code: 'USD',
//         breakdown: {
//           item_total: {
//             currency_code: 'USD',
//             value: '20.00',
//           },
//         },
//       },
//       shipping: {
//         name: {
//           full_name: 'John Doe',
//         },
//         address: {
//           address_line_1: 'Elm S',
//           address_line_2: '456',
//           admin_area_2: 'Los Angeles',
//           admin_area_1: 'CA',
//           postal_code: '90001',
//           country_code: 'US',
//         },
//       },
//       invoice_id: '19239129392193',
//       items: [
//         {
//           name: 'Silent Pool Gin',
//           unit_amount: {
//             value: '20',
//             currency_code: 'USD',
//           },
//           quantity: '1',
//           description: 'Delicious.',
//         },
//       ],
//     },
//   ],
//   application_context: {
//     landing_page: 'NO_PREFERENCE',
//     shipping_preference: 'GET_FROM_FILE',
//     user_action: 'CONTINUE',
//     return_url: 'http://www.example.com/success.html',
//     cancel_url: 'http://www.example.com/cancel.html',
//   },
// });

// const requestOptions = {
//   method: 'POST',
//   headers: myHeaders,
//   body: raw,
//   redirect: 'follow',
// };

// fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', requestOptions)
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// const myHeaders = new Headers();
// myHeaders.append('Content-Type', 'application/json');
// myHeaders.append(
//   'Authorization',
//   'Bearer A21AALpj3yMl635GJ51--ESE8I4O-zRnuY9Gzkux8a2NRShMawm2XfxTm-cWPs7vamB8xO2u63XzjFQSHjlMUnuM14XqL559A'
// );

// const raw = JSON.stringify({
//   intent: 'AUTHORIZE',
//   purchase_units: [
//     {
//       amount: {
//         value: '70',
//         currency_code: 'USD',
//         breakdown: {
//           item_total: {
//             currency_code: 'USD',
//             value: '70.00',
//           },
//         },
//       },
//       shipping: {
//         name: {
//           full_name: 'John Doe',
//         },
//         address: {
//           address_line_1: 'Elm S',
//           address_line_2: '456',
//           admin_area_2: 'Los Angeles',
//           admin_area_1: 'CA',
//           postal_code: '010',
//           country_code: 'US',
//         },
//       },
//       invoice_id: '19239129392193',
//       items: [
//         {
//           name: 'Silent Pool Gin',
//           unit_amount: {
//             value: '20',
//             currency_code: 'USD',
//           },
//           quantity: '1',
//           description: 'Delicious.',
//         },
//         {
//           name: 'Water',
//           unit_amount: {
//             value: '10',
//             currency_code: 'USD',
//           },
//           quantity: '5',
//           description: 'HOT WATER',
//         },
//       ],
//     },
//   ],
//   application_context: {
//     landing_page: 'NO_PREFERENCE',
//     shipping_preference: 'GET_FROM_FILE',
//     user_action: 'CONTINUE',
//     return_url: 'http://www.example.com/success.html',
//     cancel_url: 'http://www.example.com/cancel.html',
//   },
// });

// const requestOptions = {
//   method: 'POST',
//   headers: myHeaders,
//   body: raw,
//   redirect: 'follow',
// };

// fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', requestOptions)
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));
// const myHeaders = new Headers();
// myHeaders.append('Content-Type', 'application/json');
// myHeaders.append(
//   'Authorization',
//   'Bearer A21AALpj3yMl635GJ51--ESE8I4O-zRnuY9Gzkux8a2NRShMawm2XfxTm-cWPs7vamB8xO2u63XzjFQSHjlMUnuM14XqL559A'
// );
// const raw = JSON.stringify({
//   intent: 'CAPTURE',
//   purchase_units: [
//     {
//       amount: {
//         currency_code: 'USD',
//         value: '2',
//         breakdown: {
//           item_total: {
//             currency_code: 'USD',
//             value: '2.00',
//           },
//         },
//       },
//       items: [
//         {
//           name: 'Apple',
//           unit_amount: {
//             value: '1',
//             currency_code: 'USD',
//           },
//           quantity: '1',
//         },
//         {
//           name: 'Apple2',
//           unit_amount: {
//             value: '1',
//             currency_code: 'USD',
//           },
//           quantity: '1',
//         },
//       ],
//     },
//   ],
//   application_context: {
//     landing_page: 'NO_PREFERENCE',
//     shipping_preference: 'GET_FROM_FILE',
//     user_action: 'CONTINUE',
//     return_url:
//       'https://mts.paypalcorp.com/globaltest/index.php?action=ECreturn',
//     cancel_url:
//       'https://mts.paypalcorp.com/globaltest/index.php?action=ECcancel',
//   },
// });

// const requestOptions = {
//   method: 'POST',
//   headers: myHeaders,
//   body: raw,
//   redirect: 'follow',
// };

// fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', requestOptions)
//   .then((response) => response.text())
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));
console.log('test');
const myHeaders = new Headers();
myHeaders.append('Content-Type', 'application/json');
myHeaders.append(
  'Authorization',
  'Bearer A21AALpj3yMl635GJ51--ESE8I4O-zRnuY9Gzkux8a2NRShMawm2XfxTm-cWPs7vamB8xO2u63XzjFQSHjlMUnuM14XqL559A'
);

const raw = JSON.stringify({
  intent: 'CAPTURE',
  purchase_units: [
    {
      amount: {
        currency_code: 'USD',
        value: '2',
        breakdown: {
          item_total: {
            currency_code: 'USD',
            value: '2.00',
          },
        },
      },
      items: [
        {
          name: 'Apple',
          unit_amount: {
            value: '1',
            currency_code: 'USD',
          },
          quantity: '1',
        },
        {
          name: 'Apple2',
          unit_amount: {
            value: '1',
            currency_code: 'USD',
          },
          quantity: '1',
        },
      ],
    },
  ],
  payment_source: {
    paypal: {
      experience_context: {
        landing_page: 'NO_PREFERENCE',
        shipping_preference: 'GET_FROM_FILE',
        user_action: 'CONTINUE',
        return_url:
          'https://mts.paypalcorp.com/globaltest/index.php?action=ECreturn',
        cancel_url:
          'https://mts.paypalcorp.com/globaltest/index.php?action=ECcancel',
      },
    },
  },
});

const requestOptions = {
  method: 'POST',
  headers: myHeaders,
  body: raw,
  redirect: 'follow',
};

fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
