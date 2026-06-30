import { Component } from '@angular/core';
import { ProductListComponent } from './product-list/product-list.component';
import { UserListComponent } from './user-list/user-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, UserListComponent], // 2. ใส่ UserListComponent เพิ่มในนี้
  template: `
    <app-product-list></app-product-list>
    <hr /> <app-user-list></app-user-list> `
})
export class AppComponent {
  title = 'product-frontend';
}
