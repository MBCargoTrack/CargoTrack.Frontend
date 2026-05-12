import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, input, resource, signal, ViewEncapsulation } from '@angular/core';
import { RouterLink } from "@angular/router";
import { lastValueFrom } from 'rxjs';
import { ODataModel } from '../../models/Odata.model';
import { FlexiGridColumnComponent, FlexiGridModule, FlexiGridService, StateModel } from 'flexi-grid';

@Component({
  imports: [RouterLink,FlexiGridModule],
  templateUrl: './cargos.component.html',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})

export default class CargosComponent {
 token=signal<string>("eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjAxOWUxYzMyLTQ0ZmQtN2Q1OC1iOWMyLTQ2MjIxMmEyNmFmMSIsIm5iZiI6MTc3ODU4OTUxNywiZXhwIjoxNzc4Njc1OTE3LCJpc3MiOiJNaXJhbGFtIiwiYXVkIjoiTWlyYWxhbSJ9.JDYZwY48C9JmXhw2P6Qf8xWY0kagW70beJXvy4LyP34I90BbM1TMK_MEhawVrhpq-C3Eir42w-n9NMOM_4fn6g");
 
  result=resource({
    request:()=>this.state(),
    loader:async ()=>{
      let endpoint="https://localhost:7213/odata/cargos?$count=true";
      const odataEndpoint=this.#grid.getODataEndpoint(this.state());
      endpoint += "&" + odataEndpoint;
      var res=await lastValueFrom(this.#http.get<ODataModel<any[]>>(endpoint,{
        headers:{"Authorization":"bearer "+this.token()}
      }));
      return res;
    }
  });
  
 data = computed(() => {
  const d = this.result.value()?.value ?? [];
  console.log("DATA UPDATED:", d);
  return d;
});
  
  total =computed(()=>this.result.value()?.['@odata.count'] ?? 0);
  loading =computed(()=>this.result.isLoading());
  state=signal<StateModel>(new StateModel());


 #http=inject(HttpClient);
 #grid=inject(FlexiGridService);

 dataStateChange(event:StateModel){
  this.state.set(event);
 }
}
