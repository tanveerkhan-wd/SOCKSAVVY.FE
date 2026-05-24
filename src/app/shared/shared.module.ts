import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './frontend/components/header/header.component';
import { HeaderCategoryComponent } from './frontend/components/header-category/header-category.component';
import { RouterModule } from '@angular/router';
import { ToastComponent } from './common/components/toast/toast.component';
import { ButtonRectangleComponent } from './common/components/button-rectangle/button-rectangle.component';
import { TextInputComponent } from './common/components/text-input/text-input.component';
import { ReactiveFormsModule } from '@angular/forms';
import { DropdownComponent } from './common/components/dropdown/dropdown.component';
import { TabsComponent } from './common/components/tabs/tabs.component';
import { ResponsiveTableComponent } from './common/components/responsive-table/responsive-table.component';
import { PaginationComponent } from './common/components/pagination/pagination.component';
import { ProductCardComponent } from './common/components/product-card/product-card.component';
import { FileUploaderComponent } from './common/components/file-uploader/file-uploader.component';


@NgModule({
  declarations: [
    HeaderComponent,
    HeaderCategoryComponent,
    ToastComponent,
    ButtonRectangleComponent,
    TextInputComponent,
    DropdownComponent,
    TabsComponent,
    ResponsiveTableComponent,
    PaginationComponent,
    ProductCardComponent,
    FileUploaderComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule
  ],
  exports: [
    HeaderComponent,
    HeaderCategoryComponent,
    RouterModule,
    ToastComponent,
    ButtonRectangleComponent,
    TextInputComponent,
    DropdownComponent,
    TabsComponent,
    ResponsiveTableComponent,
    ProductCardComponent,
    PaginationComponent,
    FileUploaderComponent
  ]
})
export class SharedModule { }
