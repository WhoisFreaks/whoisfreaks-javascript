# WhoisFreaks.SignupFraudDomain

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **String** | The email&#39;s domain. | [optional] 
**isTrustedProvider** | **Boolean** | Well-established email provider. | [optional] 
**isKnownAbusive** | **Boolean** | Known disposable or abusive email provider (a hard block). | [optional] 
**registered** | **Boolean** | The domain is registered. | [optional] 
**createdDate** | **Date** | Registration date. | [optional] 
**updatedDate** | **Date** | Last update of the registration. | [optional] 
**expiryDate** | **Date** | Expiry date. | [optional] 
**ageDays** | **Number** | Days since registration. | [optional] 
**registrar** | **String** | Registrar name. | [optional] 
**privacyWhois** | **Boolean** | The registrant is hidden or redacted. | [optional] 
**mxRecords** | **[String]** | The domain&#39;s mail servers. | [optional] 
**mxProvider** | **String** | Mail provider recognised from the MX records, such as google, microsoft, zoho, proofpoint. | [optional] 
**hasNullMx** | **Boolean** | The domain publishes a null MX and accepts no email (a hard block). | [optional] 
**disposableMxHost** | **String** | The mail server shared with known disposable services, when one is found. | [optional] 
**hasSpf** | **Boolean** | The domain publishes an SPF record. | [optional] 
**hasDmarc** | **Boolean** | The domain publishes a DMARC record. | [optional] 
**dmarcPolicy** | **String** | The DMARC policy, when DMARC exists. | [optional] 
**isRiskyTld** | **Boolean** | The TLD is frequently abused. | [optional] 
**isSpamListed** | **Boolean** | The domain is listed in spam databases. | [optional] 
**reputation** | [**SignupFraudDomainReputation**](SignupFraudDomainReputation.md) |  | [optional] 


