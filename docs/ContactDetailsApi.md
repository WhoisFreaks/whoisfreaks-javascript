# WhoisFreaks.ContactDetailsApi

All URIs are relative to *https://api.whoisfreaks.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**contactDetails**](ContactDetailsApi.md#contactDetails) | **GET** /v1.0/contact-details | Contact Details Lookup



## contactDetails

> ContactDetailsResponse contactDetails(domainName, opts)

Contact Details Lookup

Returns the emails, phone numbers and fax numbers a website publishes for itself, each with the page it was found on and the dates it was first and last seen in our crawl. Phone and fax numbers are in E.164 form. Contacts that belong to someone else (other companies&#39; emails, values from long lists and directories, values shared by many websites, and people-search or public-records sites) are filtered out. Up to 100 contacts per page.

### Example

```javascript
import WhoisFreaks from 'whoisfreaks-js';
let defaultClient = WhoisFreaks.ApiClient.instance;
// Configure API key authorization: ApiKeyAuth
let ApiKeyAuth = defaultClient.authentications['ApiKeyAuth'];
ApiKeyAuth.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//ApiKeyAuth.apiKeyPrefix = 'Token';

let apiInstance = new WhoisFreaks.ContactDetailsApi();
let domainName = "cloudflare.com"; // String | The website to look up, e.g. cloudflare.com or shop.example.com. A full URL and internationalized names are accepted too. A leading www. is removed, so www.example.com and example.com return the same record; any other subdomain is looked up as its own record.
let opts = {
  'type': "type_example", // String | Returns only that type (any case), best first, with only that type's total. Leave it out to get all three types in one list, with a total for each.
  'page': 1 // Number | Page number, starting at 1. Each page holds up to 100 contacts.
};
apiInstance.contactDetails(domainName, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **domainName** | **String**| The website to look up, e.g. cloudflare.com or shop.example.com. A full URL and internationalized names are accepted too. A leading www. is removed, so www.example.com and example.com return the same record; any other subdomain is looked up as its own record. | 
 **type** | **String**| Returns only that type (any case), best first, with only that type&#39;s total. Leave it out to get all three types in one list, with a total for each. | [optional] 
 **page** | **Number**| Page number, starting at 1. Each page holds up to 100 contacts. | [optional] [default to 1]

### Return type

[**ContactDetailsResponse**](ContactDetailsResponse.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

