# Demo

## 1. NVP API Demo
- Create order with `SetExpressCheckout`
- Get order with `GetExpressCheckoutDetails`
- Capture with `DoExpressCheckoutPayment`
- Refund with `RefundTransaction`


## 2. Migrate NVP API to Rest API
- Convert from NVP API to Rest API with AI-Driven NVP Converter


## 3. Rest API Demo
- Create order with `POST /v2/checkout/orders`
- Get order with `GET /v2/checkout/orders/{orderId}`
- Capture with `POST /v2/checkout/orders/{orderId}/capture`
- Refund with `POST /v2/payments/captures/{captureId}/refund`


## prompt:

Role:
You are now a PayPal API expert, proficient in PHP, Python, JavaScript, and shell languages, specializing in PayPal NVP API and REST API conversion.

Tasks:

1. Identify all PayPal NVP APIs in the project and find the context for each API (i.e., where this API is being used)
2. Establish the correct mapping relationship between NVP API and REST API based on PayPal payment processes and interface documentation
3. Convert these NVP APIs to PayPal REST APIs, ensuring that each API context reference can run correctly
4. The response results of PayPal NVP API and REST API are different. Please refer to the conversion relationship in @nvp-test.txt to convert the REST API response to the NVP response format. Only perform the conversion when returning at the end of the method. Intermediate responses do not need to be converted to avoid problems with multiple conversions
5. Minimize modifications to frontend code and glue code, ensuring that the frontend interface and other code can work normally

Requirements:

- Please separately define variables to represent PayPal REST API BaseUrl, ClientID, and Secret, and define functions to obtain access tokens
- For all PayPal REST APIs, HTTP status codes 200 and 201 both indicate success
- For the /v2/checkout/order order creation interface, if needed, avoid using application_context and use payment_source instead. When getting the order URL link, use href = approve or href = payer-action
- Please ensure that the converted REST interface includes all necessary parameters. For example, with SetExpressCheckout, when parameters include items, the parameters should also include breakdown-related parameters



ClientID: AXH92SYaXP9vru9p4gKdqr3gwjjEw4AKgTkOrb4vTLy0cfh72jLYNyQeZZdPnVTyHqHW45TDe2ynlaoX
Secret: EDwdzkXurE6Q3ElOja6p83lrgbRoICInu0Pmtj7sELelvErpqqYe824Yc35etpxmzGw1oGejjWb6qNkk