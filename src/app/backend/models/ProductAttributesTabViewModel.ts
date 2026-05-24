import { BrandResponseViewModel } from "../../shared/common/models/BrandResponseViewModel";
import { CategoryResponseViewModel } from "../../shared/common/models/CategoryResponseViewModel";
import { ColorResponseViewModel } from "../../shared/common/models/ColorResponseViewModel";
import { SizeResponseViewModel } from "../../shared/common/models/SizeResponseViewModel";
import { TagResponseViewModel } from "../../shared/common/models/TagResponseViewModel";

export class ProductAttributesTabViewModel {
  brand: BrandResponseViewModel[] = [];
  size: SizeResponseViewModel[] = [];
  color: ColorResponseViewModel[] = [];
  tag: TagResponseViewModel[] = [];
  category: CategoryResponseViewModel[] = [];
}
