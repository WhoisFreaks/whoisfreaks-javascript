# WhoisFreaks.ReverseDnsResponseV24

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**totalRecords** | **Number** | Matching records. When totalRecordsCapped is true this is the cap, not the real total. | [optional] 
**totalRecordsCapped** | **Boolean** | True when counting stopped at the 10,000 cap, so the real total is higher. Present from v2.3 onwards. | [optional] 
**totalPages** | **Number** |  | [optional] 
**currentPage** | **Number** |  | [optional] 
**reverseDnsRecords** | [**[DnsEntryV24]**](DnsEntryV24.md) |  | [optional] 


