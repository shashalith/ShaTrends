import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './shared/admin-layout.component';
import { AdminDashboardComponent } from './dashboard/admin-dashboard.component';
import { ProductManagementComponent } from './products/product-management.component';
import { OrderManagementComponent } from './orders/order-management.component';
import { CustomerManagementComponent } from './customers/customer-management.component';
import { StockManagementComponent } from './stock/stock-management.component';
import { DeliveryTrackingComponent } from './delivery/delivery-tracking.component';

export const AdminRoutes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      {
        path: '',
        component: AdminDashboardComponent
      },
      {
        path: 'products',
        component: ProductManagementComponent
      },
      {
        path: 'orders',
        component: OrderManagementComponent
      },
      {
        path: 'customers',
        component: CustomerManagementComponent
      },
      {
        path: 'stock',
        component: StockManagementComponent
      },
      {
        path: 'delivery',
        component: DeliveryTrackingComponent
      }
    ]
  }
];
