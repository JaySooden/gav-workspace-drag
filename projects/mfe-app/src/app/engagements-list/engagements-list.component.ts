import { Component } from '@angular/core';

@Component({
  selector: 'engagements-list',
  templateUrl: './engagements-list.component.html',
  styleUrls: ['./engagements-list.component.scss']
})
export class EngagementsListComponent {
engagementdata: any[] =   [
    { id: 1, name: 'Engine', createdOn: '2025-08-01', status: 'Active', engagementId: 101, version: 'v1.0' },
    { id: 2, name: 'Gearbox', createdOn: '2025-08-05', status: 'Inactive', engagementId: 102, version: 'v2.1' },
    { id: 3, name: 'Brake System', createdOn: '2025-08-10', status: 'Active', engagementId: 103, version: 'v1.2' }
  ];
 
}

