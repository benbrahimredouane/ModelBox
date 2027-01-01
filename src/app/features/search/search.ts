import { Component, computed, inject, output, signal } from '@angular/core';
import { Provider } from '../../core/models/provider';
import { ModelService } from '../../core/services/model.service';

@Component({
  imports: [],
  selector: 'app-search',
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search {
       private service = inject(ModelService);
      providers  = signal<Provider[]>([]) ;

      providerChange = output<string>(); 

      ngOnInit():void{
        this.service.getProviders().subscribe({
          next:(data)=> {
            

            this.providers.set(data)
          },
          error:(err)=>{
            console.error("error getting your providers: ",err)
          }
        })
      }
      onProviderChange(providername :string){
        this.providerChange.emit(providername);
      }

      
}
