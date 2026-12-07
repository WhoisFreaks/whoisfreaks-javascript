# WhoisFreaks.ReverseDnsResponseV23

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**totalRecords** | **Number** | Matching records. When totalRecordsCapped is true this is the cap, not the real total. | [optional] 
**totalRecordsCapped** | **Boolean** | True when counting stopped at the 10,000 cap, so the real total is higher. Present from v2.3 only. | [optional] 
**totalPages** | **Number** |  | [optional] 
**currentPage** | **Number** |  | [optional] 
**reverseDnsRecords** | [**[DnsEntryV22]**](DnsEntryV22.md) |  | [optional] 


