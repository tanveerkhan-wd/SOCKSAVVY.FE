import { Component, TemplateRef, ViewChild, ChangeDetectorRef, ChangeDetectionStrategy  } from '@angular/core';
import { TabInterface } from '../../../shared/common/interface/TabInterface';
import { ProductAttributesService } from '../../services/product-attributes.service';
import { ProductAttributesTabViewModel } from '../../models/ProductAttributesTabViewModel';
import { forkJoin, Subscription } from 'rxjs';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastService } from '../../../shared/common/services/toast.service';
import { BrandResponseViewModel } from '../../../shared/common/models/BrandResponseViewModel';
import { BrandModalComponent } from '../modals/brand-modal/brand-modal.component';
import { TableActionInterface } from '../../interfaces/TableActionInterface';
import { SizeModalComponent } from '../modals/size-modal/size-modal.component';
import { SizeResponseViewModel } from '../../../shared/common/models/SizeResponseViewModel';
import { ColorModalComponent } from '../modals/color-modal/color-modal.component';
import { ColorResponseViewModel } from '../../../shared/common/models/ColorResponseViewModel';
import { TagModalComponent } from '../modals/tag-modal/tag-modal.component';
import { TagResponseViewModel } from '../../../shared/common/models/TagResponseViewModel';
import { CategoryModalComponent } from '../modals/category-modal/category-modal.component';
import { CategoryResponseViewModel } from '../../../shared/common/models/CategoryResponseViewModel';
import { Configurations } from '../../../app.constant';

@Component({
  selector: 'app-product-attributes',
  templateUrl: './product-attributes.component.html',
  styleUrl: './product-attributes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductAttributesComponent {
  context = 'Product Attributes';
  tableData: any = {};
  productAttributes: ProductAttributesTabViewModel = new ProductAttributesTabViewModel();
  tabData: TabInterface[] = [];
  modalRef?: BsModalRef;
  modalSub?: Subscription;
  activeTab: string = 'brand';
  actions: string[] = ['delete'];

  @ViewChild('brandTemplate') brandTemplate!: TemplateRef<any>;
  @ViewChild('sizeTemplate') sizeTemplate!: TemplateRef<any>;
  @ViewChild('colorTemplate') colorTemplate!: TemplateRef<any>;
  @ViewChild('tagTemplate') tagTemplate!: TemplateRef<any>;
  @ViewChild('categoryTemplate') categoryTemplate!: TemplateRef<any>;

  private readonly attributeConfig = {
    brand: { modal: BrandModalComponent, fetch: () => this.pas.getBrands(), delete: (id: number) => this.pas.deleteBrand(id) },
    size: { modal: SizeModalComponent, fetch: () => this.pas.getSizes(), delete: (id: number) => this.pas.deleteSize(id) },
    color: { modal: ColorModalComponent, fetch: () => this.pas.getColors(), delete: (id: number) => this.pas.deleteColor(id) },
    tag: { modal: TagModalComponent, fetch: () => this.pas.getTags(), delete: (id: number) => this.pas.deleteTag(id) },
    category: { modal: CategoryModalComponent, fetch: () => this.pas.getCategories(), delete: (id: number) => this.pas.deleteCategory(id) }
  };

  constructor(
    private readonly pas: ProductAttributesService,
    private readonly cdr: ChangeDetectorRef,
    private readonly modalService: BsModalService,
    private readonly toastService: ToastService,
    private readonly config: Configurations
  ) {}

  ngOnInit() {
    this.fetchTabsData();
  }

  ngAfterViewInit() {
    this.tabData = [
      { id: 'brand', label: 'Brand', icon: 'bi-award', template: this.brandTemplate },
      { id: 'size', label: 'Size', icon: 'bi-aspect-ratio', template: this.sizeTemplate },
      { id: 'color', label: 'Color', icon: 'bi-palette', template: this.colorTemplate },
      { id: 'tag', label: 'Tags', icon: 'bi-tag', template: this.tagTemplate },
      { id: 'category', label: 'Categories', icon: 'bi-folder', template: this.categoryTemplate }
    ];
  }

  fetchTabsData() {
    forkJoin({
      brand: this.pas.getBrands(),
      size: this.pas.getSizes(),
      color: this.pas.getColors(),
      tag: this.pas.getTags(),
      category: this.pas.getCategories()
    }).subscribe(result => {
      this.productAttributes = result;
      this.buildTableData();
      this.cdr.detectChanges();
    });
  }

  buildTableData() {
    const brandCol = [
      { key: 'id', label: '#'},
      { key: 'name', label: 'Name' },
      { key: 'logoUrl', label: 'Logo' },
      { key: 'description', label: 'Description' }
    ];
    const sizeCol = [
      { key: 'id', label: '#'},
      { key: 'name', label: 'Name' },
      { key: 'region', label: 'Region' }
    ];
    const colorCol = [
      { key: 'id', label: '#'},
      { key: 'name', label: 'Name' },
      { key: 'hexCode', label: 'Hex Code' }
    ];
    const tagCol = [
      { key: 'id', label: '#'},
      { key: 'name', label: 'Name' }
    ];
    const categoryCol = [
      { key: 'id', label: '#'},
      { key: 'name', label: 'Name' },
      { key: 'description', label: 'Description' }
    ];

    this.tableData = {
      brand: {
        columns: brandCol,
        data: this.productAttributes.brand
      },
      size: {
        columns: sizeCol,
        data: this.productAttributes.size
      },
      color: {
        columns: colorCol,
        data: this.productAttributes.color
      },
      tag: {
        columns: tagCol,
        data: this.productAttributes.tag
      },
      category: {
        columns: categoryCol,
        data: this.productAttributes.category
      }
    };
  }

  openModal(component: any, tab: keyof ProductAttributesTabViewModel): void {
    this.modalRef = this.modalService.show(component, {
      class: 'modal-md',
      initialState: {}
    });

    this.modalSub = this.modalRef.content.onClose.subscribe((result: any) => {
      if (result) {
        this.activeTab = tab;
        this.productAttributes[tab].push(result);
        this.cdr.detectChanges();
      }
    });
  }

  openBrandModal() {
    this.openModal(BrandModalComponent, 'brand');
  }

  openSizeModal() {
    this.openModal(SizeModalComponent, 'size');
  }

  openColorModal() {
    this.openModal(ColorModalComponent, 'color');
  }

  openTagModal() {
    this.openModal(TagModalComponent, 'tag');
  }

  openCategoryModal() {
    this.openModal(CategoryModalComponent, 'category');
  }

  handleTableAction(action: TableActionInterface, attribute: keyof typeof this.attributeConfig): void {
    if (action.type === 'delete') {
      this.deleteAttribute(attribute, action.item);
    }
  }

  deleteAttribute(attribute: keyof typeof this.attributeConfig, item: any): void {
    if (!item || !item.id) {
      this.toastService.error(`Invalid ${attribute} data`);
      return;
    }

    this.attributeConfig[attribute].delete(item.id).subscribe({
      next: () => {
        this.toastService.success(`${attribute} deleted successfully`);
        this.productAttributes[attribute] = (this.productAttributes[attribute] as any[]).filter(x => x.id !== item.id);
        this.tableData[attribute].data = this.productAttributes[attribute];
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.toastService.error(`Failed to delete ${attribute}`);
        console.error(`Error deleting ${attribute}:`, error);
      }
    });
  }

  getFileUrl(fileName: string): string {
    return this.config.fileUrl(fileName);
  }
}
