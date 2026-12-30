import { Component, inject, OnInit, signal } from "@angular/core";
import { ModelService } from "../../core/services/model.service";
import { Model } from "../../core/models/model";
import { Provider } from "../../core/models/provider";


@Component({
    selector:'app-catalogue',
    styleUrl:'./catalogue.css',
    templateUrl:'./catalogue.html',
    
})
export class catalogue implements OnInit {
    private serviceModel = inject(ModelService);

      providers : Provider[] = [] ;
      models : Model[] = [];
     

      ngOnInit():void{
        this.serviceModel.getProviders().subscribe({
            next:(data)=>{
                this.providers = data ;
                console.log("data here: ", this.providers);
            },
            error:(err)=>{
                console.error("failed to load data : ",err)
            }
        })
        this.serviceModel.getModels().subscribe({
            next:(data) =>{
                this.models = data;
                                console.log("data here: ", this.models);


            },
            error:(err)=>{
                console.error("error when trying to bring your data : ",err)
            }
        })
      }
}