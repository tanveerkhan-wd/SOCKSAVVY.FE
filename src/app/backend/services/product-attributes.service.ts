import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Configurations } from '../../app.constant';
import { Observable } from 'rxjs';
import { BrandResponseViewModel } from '../../shared/common/models/BrandResponseViewModel';
import { ColorResponseViewModel } from '../../shared/common/models/ColorResponseViewModel';
import { SizeResponseViewModel } from '../../shared/common/models/SizeResponseViewModel';
import { TagResponseViewModel } from '../../shared/common/models/TagResponseViewModel';
import { CategoryResponseViewModel } from '../../shared/common/models/CategoryResponseViewModel';

@Injectable({
  providedIn: 'root'
})
export class ProductAttributesService {
  private readonly baseApiUrl: string = '';

  constructor(
    private http: HttpClient,
    private readonly configurations: Configurations
  ) {
    this.baseApiUrl = this.configurations.buildEndpoint('product-attributes');
  }

  getBrands(): Observable<BrandResponseViewModel[]> {
    return this.http.get<BrandResponseViewModel[]>(this.baseApiUrl + '/Brand');
  }

  getColors(): Observable<ColorResponseViewModel[]> {
    return this.http.get<ColorResponseViewModel[]>(this.baseApiUrl + '/Color');
  }

  getSizes(): Observable<SizeResponseViewModel[]> {
    return this.http.get<SizeResponseViewModel[]>(this.baseApiUrl + '/Size');
  }

  getTags(): Observable<TagResponseViewModel[]> {
    return this.http.get<TagResponseViewModel[]>(this.baseApiUrl + '/Tag');
  }

  getCategories(): Observable<CategoryResponseViewModel[]> {
    return this.http.get<CategoryResponseViewModel[]>(this.baseApiUrl + '/Category');
  }

  addBrand(brand: FormData): Observable<any> {
    return this.http.post<any>(`${this.baseApiUrl}/Brand`, brand);
  }

  deleteBrand(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseApiUrl}/Brand/${id}`);
  }

  addCategory(category: CategoryResponseViewModel): Observable<CategoryResponseViewModel> {
    return this.http.post<CategoryResponseViewModel>(this.baseApiUrl + '/Category', category);
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseApiUrl}/Category/${id}`);
  }

  addColor(color: ColorResponseViewModel): Observable<ColorResponseViewModel> {
    return this.http.post<ColorResponseViewModel>(this.baseApiUrl + '/Color', color);
  }
  deleteColor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseApiUrl}/Color/${id}`);
  }
  addSize(size: SizeResponseViewModel): Observable<SizeResponseViewModel> {
    return this.http.post<SizeResponseViewModel>(this.baseApiUrl + '/Size', size);
  }
  deleteSize(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseApiUrl}/Size/${id}`);
  }
  addTag(tag: TagResponseViewModel): Observable<TagResponseViewModel> {
    return this.http.post<TagResponseViewModel>(this.baseApiUrl + '/Tag', tag);
  }
  deleteTag(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseApiUrl}/Tag/${id}`);
  }
}
