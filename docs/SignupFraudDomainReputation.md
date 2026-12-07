# WhoisFreaks.SignupFraudDomainReputation

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**verdict** | **String** | Domain Reputation verdict. | [optional] 
**severity** | **String** | Severity of the main threat. | [optional] 
**confidence** | **Number** | Confidence of the verdict, 0 to 1. | [optional] 
**trustScore** | **Number** | 0 to 100; higher is more trustworthy. | [optional] 
**trustBand** | **String** | Band of trust_score. | [optional] 
**isDga** | **Boolean** | The name looks algorithmically generated. | [optional] 
**dgaScore** | **Number** | 0 to 1 DGA likelihood. | [optional] 
**threatTypes** | **[String]** | Threat categories matched, such as phishing or spam. | [optional] 
**pivotMatches** | [**[SignupFraudDomainReputationPivotMatchesInner]**](SignupFraudDomainReputationPivotMatchesInner.md) | Infrastructure shared with known malicious domains. | [optional] 
**recommendedAction** | **String** | Domain Reputation&#39;s own recommendation. | [optional] 
**deliverabilityScore** | **Number** | Email setup score, 0 to 100. | [optional] 
**deliverabilityGrade** | **String** | Grade of deliverability_score. | [optional] 
**dkimFound** | **Boolean** | A DKIM selector was found. | [optional] 
**whyFlagged** | **[String]** | Human-readable reasons from Domain Reputation. | [optional] 


