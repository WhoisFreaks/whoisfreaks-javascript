# WhoisFreaks.SignupFraudDetectionApi

All URIs are relative to *https://api.whoisfreaks.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**signupFraudCheck**](SignupFraudDetectionApi.md#signupFraudCheck) | **POST** /v1.0/signup/fraud | Signup Fraud Check



## signupFraudCheck

> SignupFraudResponse signupFraudCheck(signupFraudRequest)

Signup Fraud Check

Send the email address from your signup form, and optionally the signup IP and the country the user gave, and get back one decision (allow, review or block), a risk score from 0 to 100 and the reasons behind it. The mailbox, the email&#39;s domain (WHOIS, DNS and Domain Reputation) and the IP (IP Reputation) are checked in parallel; the answer comes within 5 seconds, or 15 seconds with deep_search. If one check is slow or fails, the API still answers 200 with a verdict from the checks that completed. Emails and IPs are not stored or logged.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.SignupFraudDetectionApi();
let signupFraudRequest = {"email":"john.doe+trial3@quickmail-hub.xyz","ip":"185.220.101.4","country":"DE","deep_search":false}; // SignupFraudRequest | 
apiInstance.signupFraudCheck(signupFraudRequest).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **signupFraudRequest** | [**SignupFraudRequest**](SignupFraudRequest.md)|  | 

### Return type

[**SignupFraudResponse**](SignupFraudResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

