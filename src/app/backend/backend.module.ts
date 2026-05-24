import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BackendRoutingModule } from './backend-routing.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SharedModule } from '../shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { AdminBaseComponent } from './components/admin-base/admin-base.component';
import { SideNavBarComponent } from './components/common/side-nav-bar/side-nav-bar.component';
import { TopNavBarComponent } from './components/common/top-nav-bar/top-nav-bar.component';
import { WidgetCardComponent } from './components/common/widget-card/widget-card.component';
import { UsersComponent } from './components/users/users.component';
import { FilterComponent } from './components/common/filter/filter.component';
import { ModalModule } from 'ngx-bootstrap/modal';
import { UserModalComponent } from './components/modals/user-modal/user-modal.component';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { ProductsComponent } from './components/products/products.component';
import { ProductAttributesComponent } from './components/product-attributes/product-attributes.component';
import { BrandModalComponent } from './components/modals/brand-modal/brand-modal.component';
import { SizeModalComponent } from './components/modals/size-modal/size-modal.component';
import { ColorModalComponent } from './components/modals/color-modal/color-modal.component';
import { TagModalComponent } from './components/modals/tag-modal/tag-modal.component';
import { CategoryModalComponent } from './components/modals/category-modal/category-modal.component';
import { ProductListComponent } from './components/products/product-list/product-list.component';


@NgModule({
  declarations: [
    DashboardComponent,
    AdminBaseComponent,
    SideNavBarComponent,
    TopNavBarComponent,
    WidgetCardComponent,
    UsersComponent,
    FilterComponent,
    UserModalComponent,
    UserDetailsComponent,
    ProductsComponent,
    ProductAttributesComponent,
    BrandModalComponent,
    SizeModalComponent,
    ColorModalComponent,
    TagModalComponent,
    CategoryModalComponent,
    ProductListComponent,
  ],
  imports: [
    CommonModule,
    BackendRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    ModalModule.forRoot()
  ]
})
export class BackendModule { }
