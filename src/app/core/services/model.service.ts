import { provideHttpClient } from "@angular/common/http";
import { Injectable , inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Provider } from "../models/provider";
import { Model } from "../models/model";

@Injectable({
    providedIn : 'root'
})
export class ModelService {
    private http = inject(HttpClient);
    private baseUrl = "http://localhost:3000";


    getModels():Observable<Model[]>{
        return this.http.get<Model[]>(
            `${this.baseUrl}/models`
        );
    }
    getModelById(id:number):Observable<Model>{
        return this.http.get<Model>(
            this.baseUrl+"/{id}"
        )
    }
    getProviders():Observable<Provider[]>{
        return this.http.get<Provider[]>(this.baseUrl+ "/providers");
    }

  

}