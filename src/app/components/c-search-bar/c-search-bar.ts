import { Component, EventEmitter } from '@angular/core';
import { ServerSearch } from '../../server/server-search';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-c-search-bar',
  imports: [],
  templateUrl: './c-search-bar.html',
  styleUrl: './c-search-bar.css',
})
export class CSearchBar {
  showSearch!: boolean
  url!:any
  subscription!: Subscription;

  constructor(private serverSearch: ServerSearch) {
    
     
  }
  
  ngOnInit(){
    this.subscription=this.serverSearch.showSearchData.subscribe(vaule=>this.showSearch=vaule)
  }

  onChangeSearch(event: Event) {
    this.serverSearch.searchUpdata((event.target as HTMLInputElement).value);
  }
  onChangeShowSearch() {
    this.serverSearch.showSearchUpdata(false);
  }
}
