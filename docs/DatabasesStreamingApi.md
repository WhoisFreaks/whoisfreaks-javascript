# WhoisFreaks.DatabasesStreamingApi

All URIs are relative to *https://api.whoisfreaks.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**streamDomainerCctld**](DatabasesStreamingApi.md#streamDomainerCctld) | **GET** /v3.3/stream/domainer/cctld | Stream newly registered ccTLD domains (CSV)
[**streamDomainerCctldCleaned**](DatabasesStreamingApi.md#streamDomainerCctldCleaned) | **GET** /v3.3/stream/domainer/cctld/cleaned | Stream cleaned newly registered ccTLD domains (CSV)
[**streamDomainerCctldCleanedEmail**](DatabasesStreamingApi.md#streamDomainerCctldCleanedEmail) | **GET** /v3.3/stream/domainer/cctld/cleaned/email | Stream cleaned newly registered ccTLD domains with an email (CSV)
[**streamDomainerCctldCleanedPhone**](DatabasesStreamingApi.md#streamDomainerCctldCleanedPhone) | **GET** /v3.3/stream/domainer/cctld/cleaned/phone | Stream cleaned newly registered ccTLD domains with a phone (CSV)
[**streamDomainerCctldCleanedSample**](DatabasesStreamingApi.md#streamDomainerCctldCleanedSample) | **GET** /v3.3/stream/domainer/sample/cctld/cleaned | Stream a sample of cleaned newly registered ccTLD domains (CSV)
[**streamDomainerCctldSample**](DatabasesStreamingApi.md#streamDomainerCctldSample) | **GET** /v3.3/stream/domainer/sample/cctld | Stream a sample of newly registered ccTLD domains (CSV)
[**streamDomainerDropped**](DatabasesStreamingApi.md#streamDomainerDropped) | **GET** /v3.3/stream/domainer/dropped | Stream dropped domains (CSV)
[**streamDomainerDroppedBacklinks**](DatabasesStreamingApi.md#streamDomainerDroppedBacklinks) | **GET** /v3.3/stream/domainer/dropped/backlinks | Stream dropped domains with backlinks (CSV)
[**streamDomainerDroppedBacklinksSample**](DatabasesStreamingApi.md#streamDomainerDroppedBacklinksSample) | **GET** /v3.3/stream/domainer/sample/dropped/backlinks | Stream a sample of dropped domains with backlinks (CSV)
[**streamDomainerDroppedSample**](DatabasesStreamingApi.md#streamDomainerDroppedSample) | **GET** /v3.3/stream/domainer/sample/dropped | Stream a sample of dropped domains (CSV)
[**streamDomainerExpired**](DatabasesStreamingApi.md#streamDomainerExpired) | **GET** /v3.3/stream/domainer/expired | Stream expiring domains (CSV)
[**streamDomainerExpiredCleaned**](DatabasesStreamingApi.md#streamDomainerExpiredCleaned) | **GET** /v3.3/stream/domainer/expired/cleaned | Stream cleaned expiring domains (CSV)
[**streamDomainerExpiredCleanedEmail**](DatabasesStreamingApi.md#streamDomainerExpiredCleanedEmail) | **GET** /v3.3/stream/domainer/expired/cleaned/email | Stream cleaned expiring domains with an email (CSV)
[**streamDomainerExpiredCleanedPhone**](DatabasesStreamingApi.md#streamDomainerExpiredCleanedPhone) | **GET** /v3.3/stream/domainer/expired/cleaned/phone | Stream cleaned expiring domains with a phone (CSV)
[**streamDomainerExpiredCleanedSample**](DatabasesStreamingApi.md#streamDomainerExpiredCleanedSample) | **GET** /v3.3/stream/domainer/sample/expired/cleaned | Stream a sample of cleaned expiring domains (CSV)
[**streamDomainerExpiredSample**](DatabasesStreamingApi.md#streamDomainerExpiredSample) | **GET** /v3.3/stream/domainer/sample/expired | Stream a sample of expiring domains (CSV)
[**streamDomainerGtld**](DatabasesStreamingApi.md#streamDomainerGtld) | **GET** /v3.3/stream/domainer/gtld | Stream newly registered gTLD domains (CSV)
[**streamDomainerGtldCleaned**](DatabasesStreamingApi.md#streamDomainerGtldCleaned) | **GET** /v3.3/stream/domainer/gtld/cleaned | Stream cleaned newly registered gTLD domains (CSV)
[**streamDomainerGtldCleanedEmail**](DatabasesStreamingApi.md#streamDomainerGtldCleanedEmail) | **GET** /v3.3/stream/domainer/gtld/cleaned/email | Stream cleaned newly registered gTLD domains with an email (CSV)
[**streamDomainerGtldCleanedPhone**](DatabasesStreamingApi.md#streamDomainerGtldCleanedPhone) | **GET** /v3.3/stream/domainer/gtld/cleaned/phone | Stream cleaned newly registered gTLD domains with a phone (CSV)
[**streamDomainerGtldCleanedSample**](DatabasesStreamingApi.md#streamDomainerGtldCleanedSample) | **GET** /v3.3/stream/domainer/sample/gtld/cleaned | Stream a sample of cleaned newly registered gTLD domains (CSV)
[**streamDomainerGtldSample**](DatabasesStreamingApi.md#streamDomainerGtldSample) | **GET** /v3.3/stream/domainer/sample/gtld | Stream a sample of newly registered gTLD domains (CSV)
[**streamThreatFeedMalware**](DatabasesStreamingApi.md#streamThreatFeedMalware) | **GET** /v3.4/stream/threat-feed/malware | Stream the daily malware threat feed (CSV)
[**streamThreatFeedMalwareSample**](DatabasesStreamingApi.md#streamThreatFeedMalwareSample) | **GET** /v3.4/stream/threat-feed/malware/sample | Stream a sample of the malware threat feed (CSV)
[**streamThreatFeedPhishing**](DatabasesStreamingApi.md#streamThreatFeedPhishing) | **GET** /v3.4/stream/threat-feed/phishing | Stream the daily phishing threat feed (CSV)
[**streamThreatFeedPhishingSample**](DatabasesStreamingApi.md#streamThreatFeedPhishingSample) | **GET** /v3.4/stream/threat-feed/phishing/sample | Stream a sample of the phishing threat feed (CSV)
[**streamThreatFeedSpam**](DatabasesStreamingApi.md#streamThreatFeedSpam) | **GET** /v3.4/stream/threat-feed/spam | Stream the daily spam threat feed (CSV)
[**streamThreatFeedSpamSample**](DatabasesStreamingApi.md#streamThreatFeedSpamSample) | **GET** /v3.4/stream/threat-feed/spam/sample | Stream a sample of the spam threat feed (CSV)



## streamDomainerCctld

> String streamDomainerCctld(date, opts)

Stream newly registered ccTLD domains (CSV)

Streams the daily file of newly registered ccTLD domains for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerCctld(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerCctldCleaned

> String streamDomainerCctldCleaned(date, opts)

Stream cleaned newly registered ccTLD domains (CSV)

Streams the daily file of cleaned newly registered ccTLD domains for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerCctldCleaned(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerCctldCleanedEmail

> String streamDomainerCctldCleanedEmail(date, opts)

Stream cleaned newly registered ccTLD domains with an email (CSV)

Streams the daily file of cleaned newly registered ccTLD domains with an email for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerCctldCleanedEmail(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerCctldCleanedPhone

> String streamDomainerCctldCleanedPhone(date, opts)

Stream cleaned newly registered ccTLD domains with a phone (CSV)

Streams the daily file of cleaned newly registered ccTLD domains with a phone for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerCctldCleanedPhone(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerCctldCleanedSample

> String streamDomainerCctldCleanedSample(opts)

Stream a sample of cleaned newly registered ccTLD domains (CSV)

Streams a fixed sample of cleaned newly registered ccTLD domains. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerCctldCleanedSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerCctldSample

> String streamDomainerCctldSample(opts)

Stream a sample of newly registered ccTLD domains (CSV)

Streams a fixed sample of newly registered ccTLD domains. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerCctldSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerDropped

> String streamDomainerDropped(date, opts)

Stream dropped domains (CSV)

Streams the daily file of dropped domains for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerDropped(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerDroppedBacklinks

> String streamDomainerDroppedBacklinks(date, opts)

Stream dropped domains with backlinks (CSV)

Streams the daily file of dropped domains with backlinks for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerDroppedBacklinks(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerDroppedBacklinksSample

> String streamDomainerDroppedBacklinksSample(opts)

Stream a sample of dropped domains with backlinks (CSV)

Streams a fixed sample of dropped domains with backlinks. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerDroppedBacklinksSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerDroppedSample

> String streamDomainerDroppedSample(opts)

Stream a sample of dropped domains (CSV)

Streams a fixed sample of dropped domains. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerDroppedSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerExpired

> String streamDomainerExpired(date, opts)

Stream expiring domains (CSV)

Streams the daily file of expiring domains for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerExpired(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerExpiredCleaned

> String streamDomainerExpiredCleaned(date, opts)

Stream cleaned expiring domains (CSV)

Streams the daily file of cleaned expiring domains for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerExpiredCleaned(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerExpiredCleanedEmail

> String streamDomainerExpiredCleanedEmail(date, opts)

Stream cleaned expiring domains with an email (CSV)

Streams the daily file of cleaned expiring domains with an email for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerExpiredCleanedEmail(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerExpiredCleanedPhone

> String streamDomainerExpiredCleanedPhone(date, opts)

Stream cleaned expiring domains with a phone (CSV)

Streams the daily file of cleaned expiring domains with a phone for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerExpiredCleanedPhone(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerExpiredCleanedSample

> String streamDomainerExpiredCleanedSample(opts)

Stream a sample of cleaned expiring domains (CSV)

Streams a fixed sample of cleaned expiring domains. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerExpiredCleanedSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerExpiredSample

> String streamDomainerExpiredSample(opts)

Stream a sample of expiring domains (CSV)

Streams a fixed sample of expiring domains. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerExpiredSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerGtld

> String streamDomainerGtld(date, opts)

Stream newly registered gTLD domains (CSV)

Streams the daily file of newly registered gTLD domains for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerGtld(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerGtldCleaned

> String streamDomainerGtldCleaned(date, opts)

Stream cleaned newly registered gTLD domains (CSV)

Streams the daily file of cleaned newly registered gTLD domains for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerGtldCleaned(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerGtldCleanedEmail

> String streamDomainerGtldCleanedEmail(date, opts)

Stream cleaned newly registered gTLD domains with an email (CSV)

Streams the daily file of cleaned newly registered gTLD domains with an email for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerGtldCleanedEmail(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerGtldCleanedPhone

> String streamDomainerGtldCleanedPhone(date, opts)

Stream cleaned newly registered gTLD domains with a phone (CSV)

Streams the daily file of cleaned newly registered gTLD domains with a phone for a given date. Pass whois&#x3D;true for the full WHOIS record with a CSV header, or whois&#x3D;false for domain names only. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerGtldCleanedPhone(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerGtldCleanedSample

> String streamDomainerGtldCleanedSample(opts)

Stream a sample of cleaned newly registered gTLD domains (CSV)

Streams a fixed sample of cleaned newly registered gTLD domains. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerGtldCleanedSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamDomainerGtldSample

> String streamDomainerGtldSample(opts)

Stream a sample of newly registered gTLD domains (CSV)

Streams a fixed sample of newly registered gTLD domains. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'whois': true, // Boolean | true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those.
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamDomainerGtldSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **whois** | **Boolean**| true streams the full WHOIS record per domain with a CSV header row; false streams only the domain names, one per line and with no header. The cleaned file types exist only in the WHOIS form, so pass true for those. | [optional] [default to false]
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamThreatFeedMalware

> String streamThreatFeedMalware(date, opts)

Stream the daily malware threat feed (CSV)

Streams the daily malware threat feed for a given date. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamThreatFeedMalware(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamThreatFeedMalwareSample

> String streamThreatFeedMalwareSample(opts)

Stream a sample of the malware threat feed (CSV)

Streams a fixed sample of the malware threat feed. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamThreatFeedMalwareSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamThreatFeedPhishing

> String streamThreatFeedPhishing(date, opts)

Stream the daily phishing threat feed (CSV)

Streams the daily phishing threat feed for a given date. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamThreatFeedPhishing(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamThreatFeedPhishingSample

> String streamThreatFeedPhishingSample(opts)

Stream a sample of the phishing threat feed (CSV)

Streams a fixed sample of the phishing threat feed. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamThreatFeedPhishingSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamThreatFeedSpam

> String streamThreatFeedSpam(date, opts)

Stream the daily spam threat feed (CSV)

Streams the daily spam threat feed for a given date. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let date = new Date("2026-10-01"); // Date | yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints.
let opts = {
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamThreatFeedSpam(date, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **date** | **Date**| yyyy-MM-dd. Streaming always requires a date, unlike the download endpoints. | 
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json


## streamThreatFeedSpamSample

> String streamThreatFeedSpamSample(opts)

Stream a sample of the spam threat feed (CSV)

Streams a fixed sample of the spam threat feed. No API key and no date are needed, so it is the quickest way to check the schema. Rows are streamed as plain uncompressed CSV text, so a parser can start on the first row while the rest is still arriving. Use offset and limit to walk the file in pages.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';

let apiInstance = new WhoisFreaks.DatabasesStreamingApi();
let opts = {
  'offset': 0, // Number | Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one.
  'limit': 100 // Number | Maximum data rows to return. Omit for the whole file. limit=0 returns the header row on its own.
};
apiInstance.streamThreatFeedSpamSample(opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **offset** | **Number**| Data rows to skip from the start of the file. The header row is never counted. Rows are skipped by reading forward, so a large offset costs more than a small one. | [optional] 
 **limit** | **Number**| Maximum data rows to return. Omit for the whole file. limit&#x3D;0 returns the header row on its own. | [optional] 

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain, application/json

