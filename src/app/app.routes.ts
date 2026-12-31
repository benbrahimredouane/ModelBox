import { Routes } from '@angular/router';
import { Catalogue } from './features/catalogue/catalogue.component';
import { Comparator } from './features/comparator/comparator';
import { ModelDetail } from './features/model-detail/model-detail';
import { NotFound } from './features/not-found/not-found';

export const routes: Routes = [
    {path :'',component:Catalogue} ,
    {path : 'compare' , component:Comparator},
    {path : 'model-detail/:id',component:ModelDetail},
    {path : '**' , component:NotFound}
    
];
