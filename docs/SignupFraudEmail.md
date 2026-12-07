# WhoisFreaks.SignupFraudEmail

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**address** | **String** | The address as sent. | [optional] 
**normalized** | **String** | The address with +tags removed (and dots removed for Gmail). | [optional] 
**isFreeProvider** | **Boolean** | The domain is a free mail provider such as Gmail or Outlook. | [optional] 
**isDisposable** | **Boolean** | The domain is a disposable or temporary email service. | [optional] 
**isRole** | **Boolean** | Role or shared address (admin@, info@, support@...). | [optional] 
**isSubaddressed** | **Boolean** | The address uses a +tag. | [optional] 
**isRelay** | **Boolean** | Privacy relay or alias, such as Apple Hide My Email. | [optional] 
**usernameRandomScore** | **Number** | 0 to 1, how machine-generated the username looks. Higher is more random. | [optional] 
**didYouMean** | **String** | The likely intended address when the domain looks like a typo of a popular mail domain. Present only then. | [optional] 
**deliverability** | **String** | Result of the mailbox check. Present only when the mailbox was checked. | [optional] 
**isCatchAll** | **Boolean** | The domain accepts mail for any address. Mailbox check only. | [optional] 
**isMailboxFull** | **Boolean** | The mailbox is full, often a sign it is abandoned. Mailbox check only. | [optional] 



## Enum: DeliverabilityEnum


* `valid` (value: `"valid"`)

* `accept_all` (value: `"accept_all"`)

* `invalid` (value: `"invalid"`)

* `risky` (value: `"risky"`)

* `unknown` (value: `"unknown"`)

* `app_server_blocked` (value: `"app_server_blocked"`)




