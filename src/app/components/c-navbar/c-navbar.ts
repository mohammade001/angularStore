import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from '@angular/router';
import { Subscription } from 'rxjs';
import { ServerSearch } from '../../server/server-search';
import { cartItemType } from '../../type';

@Component({
  selector: 'app-c-navbar',
  imports: [NgFor, NgIf, RouterLinkActive, RouterLinkWithHref,CommonModule],
  templateUrl: './c-navbar.html',
  styleUrl: './c-navbar.css',
})
export class CNavbar implements OnInit, OnDestroy {
  listNavbar = ['Home', 'collection', 'about', 'contact'];
  showSearch!: boolean;
  isOpen: boolean = false;
  Totalcart: number = 0;
  subscription!: Subscription;

  constructor(private serverSearch: ServerSearch) {}
  onChangShowSearch() {
    this.serverSearch.showSearchUpdata(true);
  }
  ngOnInit() {
    this.subscription = this.serverSearch.cartItemData.subscribe((value) => {
      this.Totalcart = 0;
      value.map((item) => {
        this.Totalcart += item.quantity;
      });
    });
  }
  setIsOpen() {
    this.isOpen = !this.isOpen;
  }

  ngOnDestroy(){
    this.subscription.unsubscribe()
  }
}
