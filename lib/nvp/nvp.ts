import nvpConfig from './nvpConfig';

const getResponseBody = async (nvpOptions: object) => {
  const params = new URLSearchParams();
  Object.entries(nvpOptions).forEach(([key, value]) => {
    params.append(key, String(value));
  });
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params,
  };
  const response = await fetch(nvpConfig.nvpEnddpoint, options);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.text();
};

const createOrder = async (amt: number) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const nvpOptions = {
    USER: nvpConfig.USER,
    PWD: nvpConfig.PWD,
    SIGNATURE: nvpConfig.SIGNATURE,
    VERSION: nvpConfig.VERSION,
    METHOD: 'SetExpressCheckout',
    PAYMENTACTION: 'Sale',
    AMT: amt,
    CURRENCYCODE: 'USD',
    RETURNURL: `${baseUrl}/order`,
    CANCELURL: `${baseUrl}/product`,
    SHIPTONAME: 'John Doe',
    SHIPTOSTREET: '123 Broadway, New York, NY 10007, USA',
    SHIPTOSTREET2: '123 Broadway, New York, NY 10007, USA',
    SHIPTOCITY: 'New York',
    SHIPTOSTATE: 'New York',
    SHIPTOZIP: '10013',
    SHIPTOCOUNTRYCODE: 'US',
    SHIPTOPHONENUM: '8618721944555',
    ADDROVERRIDE: '0',
    BRANDNAME: 'CWENNVP',
  };
  return await getResponseBody(nvpOptions);
};

const getOrder = async (token: string) => {
  const nvpOptions = {
    USER: nvpConfig.USER,
    PWD: nvpConfig.PWD,
    SIGNATURE: nvpConfig.SIGNATURE,
    VERSION: nvpConfig.VERSION,
    METHOD: 'GetExpressCheckoutDetails',
    TOKEN: token,
  };
  return await getResponseBody(nvpOptions);
};

const doCapture = async (token: string) => {
  const currentOrderInfo = await getOrder(token);
  const searchParams = new URLSearchParams(currentOrderInfo);
  const payerId = searchParams.get('PAYERID');
  const amt = searchParams.get('AMT');
  if (!payerId) {
    throw new Error('payerId is missing');
  }
  const nvpOptions = {
    USER: nvpConfig.USER,
    PWD: nvpConfig.PWD,
    SIGNATURE: nvpConfig.SIGNATURE,
    VERSION: nvpConfig.VERSION,
    METHOD: 'DoExpressCheckoutPayment',
    TOKEN: token,
    AMT: amt,
    PAYMENTACTION: 'Sale',
    PAYERID: payerId,
  };
  return await getResponseBody(nvpOptions);
};

const refund = async (token: string) => {
  const currentOrderInfo = await getOrder(token);
  const searchParams = new URLSearchParams(currentOrderInfo);
  const transactionId = searchParams.get('TRANSACTIONID');
  if (!transactionId) {
    throw new Error('TRANSACTIONID is missing');
  }

  const nvpOptions = {
    USER: nvpConfig.USER,
    PWD: nvpConfig.PWD,
    SIGNATURE: nvpConfig.SIGNATURE,
    VERSION: nvpConfig.VERSION,
    METHOD: 'RefundTransaction',
    TRANSACTIONID: transactionId,
    REFUNDTYPE: 'Full',
  };
  return await getResponseBody(nvpOptions);
};

export default {
  createOrder: createOrder,
  getOrder: getOrder,
  doCapture: doCapture,
  refund: refund,
};
