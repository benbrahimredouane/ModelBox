import { Component, inject, OnInit, signal } from "@angular/core";
import { ModelService } from "../../core/services/model.service";
import { Model } from "../../core/models/model";
import { Provider } from "../../core/models/provider";
import { ChangeDetectorRef } from "@angular/core";
import { ModelDetail } from "../model-detail/model-detail";


@Component({
    selector:'app-catalogue',
    styleUrl:'./catalogue.css',
    templateUrl:'./catalogue.html',
    imports: [ModelDetail],
   
})
export class Catalogue implements OnInit {
    private serviceModel = inject(ModelService);
    private cdr = inject(ChangeDetectorRef);


      providers : Provider[] = [] ;
      models : Model[] = [];

      showDetails = signal(false);

      selectedModel : Model | null = null
     

      ngOnInit():void{
        this.serviceModel.getProviders().subscribe({
            next:(data)=>{
                this.providers = data ;
                console.log("data here: ", this.providers);
                this.cdr.detectChanges();
            },
            error:(err)=>{
                console.error("failed to load data : ",err)
                 this.cdr.detectChanges();
            }
        })
        this.serviceModel.getModels().subscribe({
            next:(data) =>{ 
                this.models = data;
                                console.log("data here: ", this.models);
                                 this.cdr.detectChanges();
            },
            error:(err)=>{
                console.error("error when trying to bring your data : ",err)
                 this.cdr.detectChanges();
            }
        })
      }
      openDetails(model :Model){
        this.showDetails.set(true);
        this.selectedModel = model;
      }
      closeDetails(){
        this.showDetails.set(false);
      }
      
}