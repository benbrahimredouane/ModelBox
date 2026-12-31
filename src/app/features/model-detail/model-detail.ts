import { Component, input } from "@angular/core";
import { Model } from "../../core/models/model";
import { DatePipe , DecimalPipe} from "@angular/common";

@Component({
    selector:'app-model-detail',
    templateUrl:'./model-detail.html',
    styleUrl:'./model-detail.css',
    imports : [DatePipe , DecimalPipe]
})

export class ModelDetail {

    model = input.required<Model>(); 
    
}