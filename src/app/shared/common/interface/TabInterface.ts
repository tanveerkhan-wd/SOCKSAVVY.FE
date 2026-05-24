import { TemplateRef } from "@angular/core";

export interface TabInterface {
  id: string;
  label: string;
  icon: string;
  content?: any[];
  template?: TemplateRef<any>;
  disabled?: boolean;
}
