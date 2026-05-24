import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { TabInterface } from '../../interface/TabInterface';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss'
})
export class TabsComponent implements OnChanges{
  @Input() tabs: TabInterface[] = [];
  @Input() activeTab: string = '';
  activeTabId: string = '';

  ngOnChanges(changes: SimpleChanges) {
    if (changes['tabs'] && this.tabs.length > 0 && !this.activeTab) {
      const firstEnabled = this.tabs.find(tab => !tab.disabled);
      this.activeTabId = firstEnabled ? firstEnabled.id : '';
    }
    if (this.activeTab) {
      this.activeTabId = this.activeTab;
    }
  }

  setActive(tab: TabInterface) {
    if (!tab.disabled) {
      this.activeTabId = tab.id;
    }
  }

  isActive(tabId: string): boolean {
    return this.activeTabId === tabId;
  }

}
