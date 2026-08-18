public with sharing class LeadManagementController {

    @AuraEnabled(cacheable=true)
    public static List<Lead> getLeads(String searchKey) {

        String searchText = '%' + searchKey + '%';

        return [
            SELECT Id,
                   FirstName,
                   LastName,
                   Company,
                   Status,
                   Rating,
                   LeadSource
            FROM Lead
            WHERE FirstName LIKE :searchText
               OR LastName LIKE :searchText
               OR Company LIKE :searchText
            ORDER BY CreatedDate DESC
            LIMIT 50
        ];
    }
}