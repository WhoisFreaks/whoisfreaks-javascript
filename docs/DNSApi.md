# WhoisFreaks.DNSApi

All URIs are relative to *https://api.whoisfreaks.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**dnsBulk**](DNSApi.md#dnsBulk) | **POST** /v2.0/dns/bulk/live | Bulk DNS Lookup
[**dnsHistorical**](DNSApi.md#dnsHistorical) | **GET** /v2.0/dns/historical | Historical DNS Lookup
[**dnsHistoricalV22**](DNSApi.md#dnsHistoricalV22) | **GET** /v2.2/dns/historical | Historical DNS Lookup (v2.2)
[**dnsHistoricalV23**](DNSApi.md#dnsHistoricalV23) | **GET** /v2.3/dns/historical | Historical DNS Lookup (v2.3)
[**dnsLive**](DNSApi.md#dnsLive) | **GET** /v2.0/dns/live | Live DNS Lookup
[**dnsReverse**](DNSApi.md#dnsReverse) | **GET** /v2.1/dns/reverse | Reverse DNS Lookup
[**dnsReverseV22**](DNSApi.md#dnsReverseV22) | **GET** /v2.2/dns/reverse | Reverse DNS Lookup (v2.2)
[**dnsReverseV23**](DNSApi.md#dnsReverseV23) | **GET** /v2.3/dns/reverse | Reverse DNS Lookup (v2.3)



## dnsBulk

> BulkDnsResponse dnsBulk(type, dnsBulkRequest, opts)

Bulk DNS Lookup

Up to 100 domains + 100 IPs in one request.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DNSApi();
let type = "A,MX,TXT"; // String | 
let dnsBulkRequest = new WhoisFreaks.DnsBulkRequest(); // DnsBulkRequest | 
let opts = {
  'format': "'json'" // String | 
};
apiInstance.dnsBulk(type, dnsBulkRequest, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **type** | **String**|  | [default to &#39;all&#39;]
 **dnsBulkRequest** | [**DnsBulkRequest**](DnsBulkRequest.md)|  | 
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**BulkDnsResponse**](BulkDnsResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json


## dnsHistorical

> HistoricalDnsResponse dnsHistorical(domainName, type, opts)

Historical DNS Lookup

All historical DNS records. 2 credits per page (100 records/page).

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DNSApi();
let domainName = "whoisfreaks.com"; // String | 
let type = "A,MX,TXT"; // String | 
let opts = {
  'page': 1, // Number | 
  'format': "'json'" // String | 
};
apiInstance.dnsHistorical(domainName, type, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **domainName** | **String**|  | 
 **type** | **String**|  | [default to &#39;all&#39;]
 **page** | **Number**|  | [optional] [default to 1]
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**HistoricalDnsResponse**](HistoricalDnsResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## dnsHistoricalV22

> HistoricalDnsResponseV22 dnsHistoricalV22(domainName, type, opts)

Historical DNS Lookup (v2.2)

Same records as /v2.0/dns/historical, with two differences. Each entry reports firstSeen and lastSeen instead of queryTime, and the results can be sorted. 2 credits per page (100 records/page).

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DNSApi();
let domainName = "whoisfreaks.com"; // String | Domain to look up.
let type = "A,MX,TXT"; // String | Comma separated DNS record types to return, for example A,MX,TXT. Defaults to all.
let opts = {
  'page': 1, // Number | Page of results to return. Defaults to 1.
  'sort': "sort_example", // String | Sort direction. Omit to leave the results unsorted.
  'sortBy': "'lastSeen'", // String | Field to sort on. Only applies when sort is given.
  'format': "'json'" // String | 
};
apiInstance.dnsHistoricalV22(domainName, type, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **domainName** | **String**| Domain to look up. | 
 **type** | **String**| Comma separated DNS record types to return, for example A,MX,TXT. Defaults to all. | [default to &#39;all&#39;]
 **page** | **Number**| Page of results to return. Defaults to 1. | [optional] [default to 1]
 **sort** | **String**| Sort direction. Omit to leave the results unsorted. | [optional] 
 **sortBy** | **String**| Field to sort on. Only applies when sort is given. | [optional] [default to &#39;lastSeen&#39;]
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**HistoricalDnsResponseV22**](HistoricalDnsResponseV22.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## dnsHistoricalV23

> HistoricalDnsResponseV22 dnsHistoricalV23(domainName, type, opts)

Historical DNS Lookup (v2.3)

Same response as /v2.2/dns/historical. The difference is in error handling. Up to v2.2 a query that failed or ran past the server time limit still returned HTTP 200 with totalRecords 0, which was indistinguishable from a domain with no history. From v2.3 that case returns HTTP 408 instead. 2 credits per page (100 records/page).

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DNSApi();
let domainName = "whoisfreaks.com"; // String | Domain to look up.
let type = "A,MX,TXT"; // String | Comma separated DNS record types to return, for example A,MX,TXT. Defaults to all.
let opts = {
  'page': 1, // Number | Page of results to return. Defaults to 1.
  'sort': "sort_example", // String | Sort direction. Omit to leave the results unsorted.
  'sortBy': "'lastSeen'", // String | Field to sort on. Only applies when sort is given.
  'format': "'json'" // String | 
};
apiInstance.dnsHistoricalV23(domainName, type, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **domainName** | **String**| Domain to look up. | 
 **type** | **String**| Comma separated DNS record types to return, for example A,MX,TXT. Defaults to all. | [default to &#39;all&#39;]
 **page** | **Number**| Page of results to return. Defaults to 1. | [optional] [default to 1]
 **sort** | **String**| Sort direction. Omit to leave the results unsorted. | [optional] 
 **sortBy** | **String**| Field to sort on. Only applies when sort is given. | [optional] [default to &#39;lastSeen&#39;]
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**HistoricalDnsResponseV22**](HistoricalDnsResponseV22.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## dnsLive

> DnsResponse dnsLive(type, opts)

Live DNS Lookup

Real-time DNS record lookup. 1 credit per query.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DNSApi();
let type = "A,MX,TXT"; // String | all or comma-separated: A,MX,NS,TXT,SOA,SPF,AAAA,CNAME
let opts = {
  'domainName': "whoisfreaks.com", // String | 
  'ipAddress': "8.8.8.8", // String | Use for PTR lookups
  'format': "'json'" // String | 
};
apiInstance.dnsLive(type, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **type** | **String**| all or comma-separated: A,MX,NS,TXT,SOA,SPF,AAAA,CNAME | [default to &#39;all&#39;]
 **domainName** | **String**|  | [optional] 
 **ipAddress** | **String**| Use for PTR lookups | [optional] 
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**DnsResponse**](DnsResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## dnsReverse

> ReverseDnsResponse dnsReverse(value, type, opts)

Reverse DNS Lookup

Search domains by IP or DNS value. 5 credits per page.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DNSApi();
let value = "8.8.8.8"; // String | IP, CIDR, or record value
let type = "type_example"; // String | 
let opts = {
  'exact': false, // Boolean | Set true to match value exactly. Defaults to false, where value is treated as a pattern and '*' matches any characters. Ignored for A and AAAA records, which always match the IP.
  'page': 1, // Number | 
  'format': "'json'", // String | 
  'sort': "sort_example" // String | Sort direction. Omit to leave the results unsorted.
};
apiInstance.dnsReverse(value, type, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **value** | **String**| IP, CIDR, or record value | 
 **type** | **String**|  | 
 **exact** | **Boolean**| Set true to match value exactly. Defaults to false, where value is treated as a pattern and &#39;*&#39; matches any characters. Ignored for A and AAAA records, which always match the IP. | [optional] [default to false]
 **page** | **Number**|  | [optional] [default to 1]
 **format** | **String**|  | [optional] [default to &#39;json&#39;]
 **sort** | **String**| Sort direction. Omit to leave the results unsorted. | [optional] 

### Return type

[**ReverseDnsResponse**](ReverseDnsResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## dnsReverseV22

> ReverseDnsResponseV22 dnsReverseV22(value, type, opts)

Reverse DNS Lookup (v2.2)

Same search as /v2.1/dns/reverse. Each entry reports firstSeen and lastSeen instead of queryTime, and the results can be sorted. 5 credits per page.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DNSApi();
let value = "8.8.8.8"; // String | IP, CIDR, or record value
let type = "type_example"; // String | DNS record type to search by.
let opts = {
  'exact': false, // Boolean | Set true to match value exactly. Defaults to false, where value is treated as a pattern and '*' matches any characters. Ignored for A and AAAA records, which always match the IP.
  'page': 1, // Number | Page of results to return. Defaults to 1.
  'sort': "sort_example", // String | Sort direction. Omit to leave the results unsorted.
  'sortBy': "'lastSeen'", // String | Field to sort on. Only applies when sort is given.
  'format': "'json'" // String | 
};
apiInstance.dnsReverseV22(value, type, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **value** | **String**| IP, CIDR, or record value | 
 **type** | **String**| DNS record type to search by. | 
 **exact** | **Boolean**| Set true to match value exactly. Defaults to false, where value is treated as a pattern and &#39;*&#39; matches any characters. Ignored for A and AAAA records, which always match the IP. | [optional] [default to false]
 **page** | **Number**| Page of results to return. Defaults to 1. | [optional] [default to 1]
 **sort** | **String**| Sort direction. Omit to leave the results unsorted. | [optional] 
 **sortBy** | **String**| Field to sort on. Only applies when sort is given. | [optional] [default to &#39;lastSeen&#39;]
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**ReverseDnsResponseV22**](ReverseDnsResponseV22.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## dnsReverseV23

> ReverseDnsResponseV23 dnsReverseV23(value, type, opts)

Reverse DNS Lookup (v2.3)

Same search as /v2.2/dns/reverse, with a bounded total. Counting every match of a broad search can take minutes, so from v2.3 the count stops at 10,000 and totalRecordsCapped reports whether it did. When totalRecordsCapped is true the real total is higher than totalRecords and totalPages is capped with it. Earlier versions still return the exact total. A query that runs past the server time limit returns HTTP 408. 5 credits per page.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DNSApi();
let value = "8.8.8.8"; // String | IP, CIDR, or record value
let type = "type_example"; // String | DNS record type to search by.
let opts = {
  'exact': false, // Boolean | Set true to match value exactly. Defaults to false, where value is treated as a pattern and '*' matches any characters. Ignored for A and AAAA records, which always match the IP.
  'page': 1, // Number | Page of results to return. Defaults to 1.
  'sort': "sort_example", // String | Sort direction. Omit to leave the results unsorted.
  'sortBy': "'lastSeen'", // String | Field to sort on. Only applies when sort is given.
  'format': "'json'" // String | 
};
apiInstance.dnsReverseV23(value, type, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **value** | **String**| IP, CIDR, or record value | 
 **type** | **String**| DNS record type to search by. | 
 **exact** | **Boolean**| Set true to match value exactly. Defaults to false, where value is treated as a pattern and &#39;*&#39; matches any characters. Ignored for A and AAAA records, which always match the IP. | [optional] [default to false]
 **page** | **Number**| Page of results to return. Defaults to 1. | [optional] [default to 1]
 **sort** | **String**| Sort direction. Omit to leave the results unsorted. | [optional] 
 **sortBy** | **String**| Field to sort on. Only applies when sort is given. | [optional] [default to &#39;lastSeen&#39;]
 **format** | **String**|  | [optional] [default to &#39;json&#39;]

### Return type

[**ReverseDnsResponseV23**](ReverseDnsResponseV23.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

