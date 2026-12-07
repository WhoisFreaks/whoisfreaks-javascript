# WhoisFreaks.SSLApi

All URIs are relative to *https://api.whoisfreaks.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**sslLookup**](SSLApi.md#sslLookup) | **GET** /v1.0/ssl/live | SSL Certificate Lookup
[**sslLookupV2**](SSLApi.md#sslLookupV2) | **GET** /v2.0/ssl/live | SSL certificate lookup (v2.0)



## sslLookup

> SslResponse sslLookup(domainName, opts)

SSL Certificate Lookup

Real-time SSL cert with optional chain.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.SSLApi();
let domainName = "whoisfreaks.com"; // String | 
let opts = {
  'chain': false, // Boolean | 
  'sslRaw': false, // Boolean | 
  'format': "'json'" // String | 
};
apiInstance.sslLookup(domainName, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **domainName** | **String**|  | 
 **chain** | **Boolean**|  | [optional] [default to false]
 **sslRaw** | **Boolean**|  | [optional] [default to false]
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**SslResponse**](SslResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## sslLookupV2

> SslResponseV2 sslLookupV2(domainName, opts)

SSL certificate lookup (v2.0)

Real-time SSL certificates for a domain, fetched both with SNI and without SNI from the domain&#39;s IP address. 1 credit per certificate returned, or 0.5 per certificate with chain&#x3D;true.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.SSLApi();
let domainName = "whoisfreaks.com"; // String | Domain to fetch the certificates for
let opts = {
  'chain': false, // Boolean | Set true to include the full certificate chain, up to the root.
  'sslRaw': false, // Boolean | Set true to include the raw PEM text of the certificates.
  'format': "'json'" // String | 
};
apiInstance.sslLookupV2(domainName, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **domainName** | **String**| Domain to fetch the certificates for | 
 **chain** | **Boolean**| Set true to include the full certificate chain, up to the root. | [optional] [default to false]
 **sslRaw** | **Boolean**| Set true to include the raw PEM text of the certificates. | [optional] [default to false]
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**SslResponseV2**](SslResponseV2.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

