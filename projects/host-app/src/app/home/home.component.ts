import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: false
})
export class HomeComponent {
  componentsdata: any[] =   [
 
  // 🔹 Added More Components
  { id: 4, name: 'Clutch Assembly', createdOn: '2025-08-12', status: 'Active', engagementId: 104, version: 'v1.0' },
  { id: 5, name: 'Suspension System', createdOn: '2025-08-15', status: 'Inactive', engagementId: 105, version: 'v1.1' },
  { id: 6, name: 'Steering Module', createdOn: '2025-08-18', status: 'Active', engagementId: 106, version: 'v2.0' },
  { id: 7, name: 'Fuel Injection System', createdOn: '2025-08-20', status: 'Active', engagementId: 107, version: 'v1.3' },
  { id: 8, name: 'Cooling Radiator', createdOn: '2025-08-22', status: 'Inactive', engagementId: 108, version: 'v1.2' },
  { id: 9, name: 'Exhaust System', createdOn: '2025-08-25', status: 'Active', engagementId: 109, version: 'v1.4' },
  { id: 10, name: 'Airbag Control Unit', createdOn: '2025-08-28', status: 'Active', engagementId: 110, version: 'v1.0' }
];
}
