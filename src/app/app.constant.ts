import { Injectable } from "@angular/core";
import { environment } from "../environments/environment";

@Injectable(
  {
  providedIn: 'root'
  }
)
export class Configurations {
  private BackEndApi: string = environment.apiUrl;

  public buildEndpoint(urlPath: string): string {
    return `${this.BackEndApi}/${urlPath}`;
  }

  public fileUrl(fileName: string): string {
    return `${environment.baseUrl}${fileName}`;
  }
}
