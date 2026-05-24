import { Component, EventEmitter, Input, Output, SimpleChanges, TemplateRef } from '@angular/core';
import { TableColumnInterface } from '../../interface/TableColumnInterface';

@Component({
  selector: 'app-responsive-table',
  templateUrl: './responsive-table.component.html',
  styleUrl: './responsive-table.component.scss'
})
export class ResponsiveTableComponent {
  @Input() columns: TableColumnInterface[] = [];
  @Input() data: any[] = [];
  @Input() actions: string[] = [];
  @Input() templates: { [key: string]: TemplateRef<any> } = {};
  @Input() pageSize: number = 10;

  @Output() pageChange = new EventEmitter<number>();
  @Output() action = new EventEmitter<{type: string, item: any}>();

  currentPage: number = 1;
  paginatedData: any[] = [];

  constructor() {}

  ngOnInit(): void {
    this.data = this.data || [];
    this.templates = this.templates || {};
    this.updatePaginatedData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] || changes['pageSize'] || changes['currentPage']) {
      this.updatePaginatedData();
    }
  }

  private updatePaginatedData(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    this.paginatedData = this.data.slice(startIndex, startIndex + this.pageSize);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.updatePaginatedData();
  }

  onAction(type: string, item: any): void {
    this.action.emit({ type, item });
  }
}
