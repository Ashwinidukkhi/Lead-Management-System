import { LightningElement, wire } from 'lwc';
import getLeads from '@salesforce/apex/LeadManagementController.getLeads';

const columns = [
    {
        label: 'First Name',
        fieldName: 'FirstName'
    },
    {
        label: 'Last Name',
        fieldName: 'LastName'
    },
    {
        label: 'Company',
        fieldName: 'Company'
    },
    {
        label: 'Status',
        fieldName: 'Status'
    },
    {
        label: 'Rating',
        fieldName: 'Rating'
    },
    {
        label: 'Lead Source',
        fieldName: 'LeadSource'
    }
];

export default class LeadManagement extends LightningElement {

    leads;
    columns = columns;
    searchKey = '';

    @wire(getLeads, { searchKey: '$searchKey' })
    wiredLeads({ data, error }) {

        if (data) {
            this.leads = data;
        }

        else if (error) {
            console.error(error);
        }
    }

    handleSearchChange(event) {
        this.searchKey = event.target.value;
    }
}