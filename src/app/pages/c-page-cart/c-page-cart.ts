import { Component, OnInit } from '@angular/core';
import { cartItemType, porduct } from '../../type';
import { ServerSearch } from '../../server/server-search';
import { Subscription } from 'rxjs';
import { ServerProduct } from '../../server/server-product';
import { CTitel } from '../../components/c-titel/c-titel';

@Component({
  selector: 'app-c-page-cart',
  imports: [CTitel],
  templateUrl: './c-page-cart.html',
  styleUrl: './c-page-cart.css',
})
export class CPageCart implements OnInit {
  dataPorducts: porduct[] = [];
  cartItem!: cartItemType[];
  subscription!: Subscription;

  constructor(private serverSearch: ServerSearch, private serverProduct: ServerProduct) {}

  ngOnInit() {
    this.serverProduct.getProducts().subscribe((data) => {
      this.dataPorducts = data;
    });
    this.subscription = this.serverSearch.cartItemData.subscribe(
      (value) => (this.cartItem = value)
    );
  }
  producitme(itemID: string, key: string) {
    const x = this.dataPorducts.filter((item) => item.id === itemID);
    if (key == 'image') {
      return x[0].image;
    } else if (key == 'name') {
      return x[0].name;
    } else {
      return x[0].price;
    }
  }

  changeInput(event: Event, idItem: string, size: string) {
    this.serverSearch.changeCartItemUpdata((event.target as HTMLInputElement).value, idItem, size);
  }
  deleteProduct(idItem: string, size: string) {
    this.serverSearch.changeCartItemUpdata('0', idItem, size);
  }
}
