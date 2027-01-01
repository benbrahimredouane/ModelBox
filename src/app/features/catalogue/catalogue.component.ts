import { Component, inject, OnInit, signal } from "@angular/core";
import { ModelService } from "../../core/services/model.service";
import { Model } from "../../core/models/model";
import { Provider } from "../../core/models/provider";

import { ModelDetail } from "../model-detail/model-detail";
import { Search } from "../search/search";
import { RouterLink } from "@angular/router";
import { ModelList } from "../model-list/model-list";


@Component({
    selector:'app-catalogue',
    styleUrl:'./catalogue.css',
    templateUrl:'./catalogue.html',
    imports: [Search, ModelList],
   
})
export class Catalogue {

  selectedprovider = signal<string>('All')


  onProviderSelected(provider : string){

    this.selectedprovider.set(provider);
    console.log(this.selectedprovider()); 

  }
  
}