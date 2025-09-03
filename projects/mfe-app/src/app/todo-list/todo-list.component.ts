import { Component } from '@angular/core';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent {

  engagementdata: any[] =   [
  { id: 1, name: 'Engine', createdOn: '2025-08-01', status: 'Active', engagementId: 101, version: 'v1.0' },
  { id: 2, name: 'Gearbox', createdOn: '2025-08-05', status: 'Inactive', engagementId: 102, version: 'v2.1' },
  { id: 3, name: 'Brake System', createdOn: '2025-08-10', status: 'Active', engagementId: 103, version: 'v1.2' },

  // 🔹 Tax Audit Related Components
  { id: 4, name: 'Tax Audit Planning', createdOn: '2025-08-15', status: 'Active', engagementId: 201, version: 'v1.0' },
  { id: 5, name: 'GST Compliance Check', createdOn: '2025-08-18', status: 'Active', engagementId: 202, version: 'v1.1' },
  { id: 6, name: 'Income Tax Review', createdOn: '2025-08-20', status: 'Inactive', engagementId: 203, version: 'v2.0' },
  { id: 7, name: 'Transfer Pricing Analysis', createdOn: '2025-08-22', status: 'Active', engagementId: 204, version: 'v1.0' },
  { id: 8, name: 'Direct Tax Reporting', createdOn: '2025-08-25', status: 'Active', engagementId: 205, version: 'v1.2' },
  { id: 9, name: 'Indirect Tax Audit', createdOn: '2025-08-28', status: 'Inactive', engagementId: 206, version: 'v1.3' }
];
}
