import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { cartItemType } from '../type';

@Injectable({
  providedIn: 'root',
})
export class ServerSearch {
  private search = new BehaviorSubject<string>('');
  private showSearch = new BehaviorSubject<boolean>(false);
  private cartItem = new BehaviorSubject<cartItemType[]>([]);

  searchData = this.search.asObservable();
  showSearchData = this.showSearch.asObservable();
  cartItemData = this.cartItem.asObservable();

  searchUpdata(searchValue: string) {
    this.search.next(searchValue);
  }
  showSearchUpdata(showSearchValue: boolean) {
    this.showSearch.next(showSearchValue);
  }

  cartData: cartItemType[] = [];
  cartItemUpdata(idItem: string, size: string) {
    const isData = this.cartData.find((item) => item.productId === idItem && item.size == size);
    if (!size) {
      alert('add size');
      return;
    }
    if (isData) {
      isData.quantity += 1;
    } else {
      this.cartData.push({ productId: idItem, size: size, quantity: 1 });
    }
    this.cartItem.next(this.cartData);
  }
  changeCartItemUpdata(quantity: string, productId: string, size: string) {
    this.cartData.map((item) =>
      item.productId === productId && item.size == size ? (item.quantity = Number(quantity)) : null
    );
    this.cartItem.next(this.cartData);
  }
}
