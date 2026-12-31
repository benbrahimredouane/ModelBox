import { Component, inject, signal } from '@angular/core';
import { ModelService } from '../../core/services/model.service';
import { Model } from '../../core/models/model';
import { ModelDetail } from '../model-detail/model-detail';
import { ModelCard } from '../model-card/model-card';

@Component({
  imports: [ModelCard],
  selector: 'app-model-list',
  styleUrl: './model-list.css',
  templateUrl: './model-list.html',
})
export class ModelList {
    private serviceModel = inject(ModelService);
    
        models  = signal<Model[]>([]);
        
      ngOnInit():void{
    
        this.serviceModel.getModels().subscribe({
            next:(data) =>{ 
                this.models.set(data);
                 console.log("data here: ", this.models);                   
            },
            error:(err)=>{
                console.error("error when trying to bring your data : ",err)
                 
            }
        })
      }
  
}
