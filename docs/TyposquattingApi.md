# WhoisFreaks.TyposquattingApi

All URIs are relative to *https://api.whoisfreaks.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**subdomainTyposquatting**](TyposquattingApi.md#subdomainTyposquatting) | **GET** /v3.0/subdomains/typos | Subdomain Typosquatting Lookup
[**typosquatting**](TyposquattingApi.md#typosquatting) | **GET** /v3.0/domain/typos | Typosquatting Lookup
[**typosquattingV31**](TyposquattingApi.md#typosquattingV31) | **GET** /v3.1/domain/typos | Typosquatting Lookup with Variant Type (v3.1)



## subdomainTyposquatting

> TyposquatSubdomainsResponse subdomainTyposquatting(opts)

Subdomain Typosquatting Lookup

Find subdomains that carry a typo variant of a brand as one of their labels, such as login.paypa1.example.com. Phishing pages often hide the brand in the subdomain of an unrelated domain, so these hosts never show up in a domain typosquatting search. Pass either keyword or pattern, not both. 5 credits per page.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.TyposquattingApi();
let opts = {
  'keyword': "paypal", // String | Brand or label to find typo variants for. 3 to 63 characters, letters, digits and hyphens, a single label with no dots, and it cannot start or end with a hyphen.
  'pattern': "paypa*", // String | Wildcard search string, where '*' matches any characters and '?' matches one. At most 2 wildcards, at least 5 characters besides the wildcards, and no more than 63 characters in total.
  'pageToken': "pageToken_example", // String | Token from nextPageToken in the previous response, needed from page 2 onward. Send it with the original keyword or pattern.
  'fetchSize': 100 // Number | Subdomains per page. 100 when the parameter is left out, and values above 10000 are capped at 10000.
};
apiInstance.subdomainTyposquatting(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **keyword** | **String**| Brand or label to find typo variants for. 3 to 63 characters, letters, digits and hyphens, a single label with no dots, and it cannot start or end with a hyphen. | [optional] 
 **pattern** | **String**| Wildcard search string, where &#39;*&#39; matches any characters and &#39;?&#39; matches one. At most 2 wildcards, at least 5 characters besides the wildcards, and no more than 63 characters in total. | [optional] 
 **pageToken** | **String**| Token from nextPageToken in the previous response, needed from page 2 onward. Send it with the original keyword or pattern. | [optional] 
 **fetchSize** | **Number**| Subdomains per page. 100 when the parameter is left out, and values above 10000 are capped at 10000. | [optional] [default to 100]

### Return type

[**TyposquatSubdomainsResponse**](TyposquatSubdomainsResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## typosquatting

> TyposquattingResponse typosquatting(opts)

Typosquatting Lookup

Find typo variants of a brand. 5 credits per page.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.TyposquattingApi();
let opts = {
  'keyword': "whoisfreaks", // String | 
  'pattern': "whois*", // String | 
  'pageToken': "pageToken_example", // String | 
  'includeCombos': false // Boolean | Set true to also return registered domains whose name starts with the keyword, such as googlepay.net for google. Works only with keyword and is ignored with pattern. Send it again with pageToken on every page.
};
apiInstance.typosquatting(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **keyword** | **String**|  | [optional] 
 **pattern** | **String**|  | [optional] 
 **pageToken** | **String**|  | [optional] 
 **includeCombos** | **Boolean**| Set true to also return registered domains whose name starts with the keyword, such as googlepay.net for google. Works only with keyword and is ignored with pattern. Send it again with pageToken on every page. | [optional] [default to false]

### Return type

[**TyposquattingResponse**](TyposquattingResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## typosquattingV31

> TyposquattingResponseV31 typosquattingV31(opts)

Typosquatting Lookup with Variant Type (v3.1)

Find registered domains that look like a brand. Same request, results and price as v3.0; v3.1 also returns variantType for each domain, which says what kind of lookalike it is. Pass either keyword or pattern, not both. 5 credits per page.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.TyposquattingApi();
let opts = {
  'keyword': "whoisfreaks", // String | Brand or label to find lookalike domains for. Pass either keyword or pattern, not both.
  'pattern': "whois*", // String | Wildcard search string, where '*' matches any characters. Pass either keyword or pattern, not both.
  'pageToken': "pageToken_example", // String | Token from nextPageToken in the previous response, needed from page 2 onward. Send it with the original keyword or pattern, and send includeCombos again if the first request used it.
  'includeCombos': false // Boolean | Set true to also return registered domains whose name starts with the keyword, such as googlepay.net for google. Works only with keyword and is ignored with pattern. Send it again with pageToken on every page.
};
apiInstance.typosquattingV31(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **keyword** | **String**| Brand or label to find lookalike domains for. Pass either keyword or pattern, not both. | [optional] 
 **pattern** | **String**| Wildcard search string, where &#39;*&#39; matches any characters. Pass either keyword or pattern, not both. | [optional] 
 **pageToken** | **String**| Token from nextPageToken in the previous response, needed from page 2 onward. Send it with the original keyword or pattern, and send includeCombos again if the first request used it. | [optional] 
 **includeCombos** | **Boolean**| Set true to also return registered domains whose name starts with the keyword, such as googlepay.net for google. Works only with keyword and is ignored with pattern. Send it again with pageToken on every page. | [optional] [default to false]

### Return type

[**TyposquattingResponseV31**](TyposquattingResponseV31.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

