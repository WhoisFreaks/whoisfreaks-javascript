# WhoisFreaks.WHOISApi

All URIs are relative to *https://api.whoisfreaks.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**bulkWhois**](WHOISApi.md#bulkWhois) | **POST** /v2.0/bulkwhois/live | Bulk WHOIS Lookup
[**whoisHistory**](WHOISApi.md#whoisHistory) | **GET** /v2.0/whois/history | Historical WHOIS records for a domain
[**whoisLive**](WHOISApi.md#whoisLive) | **GET** /v2.0/whois/live | Live WHOIS Lookup
[**whoisReverse**](WHOISApi.md#whoisReverse) | **GET** /v2.0/whois/reverse | Reverse WHOIS lookup by keyword, email, owner or company
[**whoisReverseCount**](WHOISApi.md#whoisReverseCount) | **GET** /v2.0/whois/reverse/count | Count reverse WHOIS matches
[**whoisReverseV3**](WHOISApi.md#whoisReverseV3) | **GET** /v3.0/whois/reverse | Reverse WHOIS lookup by email (v3.0)



## bulkWhois

> BulkWhoisResponse bulkWhois(bulkWhoisRequest, opts)

Bulk WHOIS Lookup

Up to 100 domains in one request. 1 credit per successful domain.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.WHOISApi();
let bulkWhoisRequest = new WhoisFreaks.BulkWhoisRequest(); // BulkWhoisRequest | 
let opts = {
  'format': "'json'" // String | 
};
apiInstance.bulkWhois(bulkWhoisRequest, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bulkWhoisRequest** | [**BulkWhoisRequest**](BulkWhoisRequest.md)|  | 
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**BulkWhoisResponse**](BulkWhoisResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json


## whoisHistory

> WhoisHistoricalResponse whoisHistory(domainName, opts)

Historical WHOIS records for a domain

Every WHOIS record captured for the domain since 1986, in one response (no pagination). Cost 2 credits.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.WHOISApi();
let domainName = "whoisfreaks.com"; // String | Domain to fetch historical WHOIS records for
let opts = {
  'format': "format_example" // String | 
};
apiInstance.whoisHistory(domainName, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **domainName** | **String**| Domain to fetch historical WHOIS records for | 
 **format** | **String**|  | [optional] 

### Return type

[**WhoisHistoricalResponse**](WhoisHistoricalResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## whoisLive

> WhoisResponse whoisLive(domainName, opts)

Live WHOIS Lookup

Real-time WHOIS lookup from authoritative servers. Cost 1 credit.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.WHOISApi();
let domainName = "whoisfreaks.com"; // String | 
let opts = {
  'format': "'json'" // String | 
};
apiInstance.whoisLive(domainName, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **domainName** | **String**|  | 
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**WhoisResponse**](WhoisResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## whoisReverse

> ReverseWhoisResponse whoisReverse(opts)

Reverse WHOIS lookup by keyword, email, owner or company

Find every domain whose WHOIS record carries a keyword, email, owner name or company. Pass exactly one of keyword, email, owner or company. Results are paginated 100 domains per page.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.WHOISApi();
let opts = {
  'keyword': "whoisfreaks", // String | Domain keyword to search for. Matches every domain that contains it unless exact is true.
  'page': 1, // Number | Page number
  'format': "format_example", // String | 
  'email': "email_example", // String | Email address in the WHOIS record, matched exactly or as a regex.
  'owner': "owner_example", // String | Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true.
  'company': "company_example", // String | Company name in the WHOIS record. Matched as a phrase unless exact is true.
  'mode': "'default'", // String | default returns each full WHOIS record. mini returns only num, domain_name, create_date, update_date, expiry_date and the registrant's name, email and company_name.
  'exact': false // Boolean | Set true to match keyword, owner or company exactly. Defaults to false.
};
apiInstance.whoisReverse(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **keyword** | **String**| Domain keyword to search for. Matches every domain that contains it unless exact is true. | [optional] 
 **page** | **Number**| Page number | [optional] 
 **format** | **String**|  | [optional] 
 **email** | **String**| Email address in the WHOIS record, matched exactly or as a regex. | [optional] 
 **owner** | **String**| Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true. | [optional] 
 **company** | **String**| Company name in the WHOIS record. Matched as a phrase unless exact is true. | [optional] 
 **mode** | **String**| default returns each full WHOIS record. mini returns only num, domain_name, create_date, update_date, expiry_date and the registrant&#39;s name, email and company_name. | [optional] [default to &#39;default&#39;]
 **exact** | **Boolean**| Set true to match keyword, owner or company exactly. Defaults to false. | [optional] [default to false]

### Return type

[**ReverseWhoisResponse**](ReverseWhoisResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## whoisReverseCount

> ReverseWhoisCountResponse whoisReverseCount(opts)

Count reverse WHOIS matches

Count the domains a reverse WHOIS search by keyword, email, owner or company would return, without fetching them. Pass exactly one of keyword, email, owner or company. Above 500,000 matches the count is an estimate. 5 credits per call.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.WHOISApi();
let opts = {
  'keyword': "whoisfreaks", // String | Domain keyword to search for. Matches every domain that contains it unless exact is true.
  'email': "email_example", // String | Email address in the WHOIS record, matched exactly or with * as a wildcard.
  'owner': "owner_example", // String | Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true.
  'company': "company_example", // String | Company name in the WHOIS record. Matched as a phrase unless exact is true.
  'mode': "'default'", // String | Count with the same matching as the default or mini reverse WHOIS mode. In mini mode an email search looks in the registrant contact only.
  'exact': false, // Boolean | Set true to match keyword, owner or company exactly. Defaults to false.
  'includes': "'registrant'", // String | Contact types an email search looks in: a comma-separated list of registrant, technical, admin and billing, or all. Defaults to registrant. Not available with mode=mini.
  'format': "'json'" // String | 
};
apiInstance.whoisReverseCount(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **keyword** | **String**| Domain keyword to search for. Matches every domain that contains it unless exact is true. | [optional] 
 **email** | **String**| Email address in the WHOIS record, matched exactly or with * as a wildcard. | [optional] 
 **owner** | **String**| Owner (registrant) name in the WHOIS record. Matched as a phrase unless exact is true. | [optional] 
 **company** | **String**| Company name in the WHOIS record. Matched as a phrase unless exact is true. | [optional] 
 **mode** | **String**| Count with the same matching as the default or mini reverse WHOIS mode. In mini mode an email search looks in the registrant contact only. | [optional] [default to &#39;default&#39;]
 **exact** | **Boolean**| Set true to match keyword, owner or company exactly. Defaults to false. | [optional] [default to false]
 **includes** | **String**| Contact types an email search looks in: a comma-separated list of registrant, technical, admin and billing, or all. Defaults to registrant. Not available with mode&#x3D;mini. | [optional] [default to &#39;registrant&#39;]
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**ReverseWhoisCountResponse**](ReverseWhoisCountResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## whoisReverseV3

> ReverseWhoisV3Response whoisReverseV3(email, opts)

Reverse WHOIS lookup by email (v3.0)

Find every domain whose WHOIS contacts carry an email address, from the search index. Results come 50 domains per page; pass nextPageToken from one response as pageToken to get the next page. totalRecords is approximate. 5 credits per page.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.WHOISApi();
let email = "admin@example.com"; // String | Email address to search for, matched exactly or with * as a wildcard.
let opts = {
  'includes': "'registrant'", // String | Contact types an email search looks in: a comma-separated list of registrant, technical, admin and billing, or all. Defaults to registrant.
  'pageToken': "pageToken_example", // String | nextPageToken from the previous response. Leave out for the first page.
  'format': "'json'" // String | 
};
apiInstance.whoisReverseV3(email, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **email** | **String**| Email address to search for, matched exactly or with * as a wildcard. | 
 **includes** | **String**| Contact types an email search looks in: a comma-separated list of registrant, technical, admin and billing, or all. Defaults to registrant. | [optional] [default to &#39;registrant&#39;]
 **pageToken** | **String**| nextPageToken from the previous response. Leave out for the first page. | [optional] 
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**ReverseWhoisV3Response**](ReverseWhoisV3Response.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

