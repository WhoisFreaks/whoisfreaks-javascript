# WhoisFreaks.DnsRecordV24

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **Number** | Numeric DNS record type: 1 A, 2 NS, 5 CNAME, 6 SOA, 12 PTR, 15 MX, 16 TXT, 28 AAAA, 99 SPF. | [optional] 
**dnsType** | **String** | Record type name, e.g. A, MX, TXT | [optional] 
**name** | **String** |  | [optional] 
**ttl** | **Number** |  | [optional] 
**rawText** | **String** | The record in zone-file format | [optional] 
**rRsetType** | **Number** |  | [optional] 
**firstSeen** | **String** | Date this record was first observed (yyyy-MM-dd). null for a few old records whose first day is not known | [optional] 
**lastSeen** | **String** | Date this record was last observed (yyyy-MM-dd) | [optional] 
**singleName** | **String** | Target host for NS, CNAME and PTR records | [optional] 
**address** | **String** |  | [optional] 
**priority** | **Number** |  | [optional] 
**exchange** | **String** |  | [optional] 
**target** | **String** |  | [optional] 
**strings** | **[String]** |  | [optional] 
**host** | **String** |  | [optional] 
**admin** | **String** |  | [optional] 
**serial** | **Number** | SOA serial; values above 2^31 are common, so it is 64-bit | [optional] 
**refresh** | **Number** |  | [optional] 
**retry** | **Number** |  | [optional] 
**expire** | **Number** |  | [optional] 
**minimum** | **Number** |  | [optional] 


