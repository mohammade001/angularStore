import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CTitel } from '../../components/c-titel/c-titel';
import { ServerProduct } from '../../server/server-product';
import { porduct } from '../../type';
import { CProductItem } from '../../components/c-product-item/c-product-item';
import { ServerSearch } from '../../server/server-search';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-component-page-collection',
  imports: [CommonModule, CTitel, FormsModule, CProductItem],
  templateUrl: './component-page-collection.html',
  styleUrl: './component-page-collection.css',
})
export class ComponentPageCollection implements OnInit, OnDestroy {
  showFillter = false;
  subCategories: string[] = [];
  categories: string[] = [];
  sortType: string = 'relavent';
  searchData: string = '';
showSearchData!:boolean
  
  subscriptionSearch!: Subscription;
  subscriptionShow!: Subscription;

  dataProducts: porduct[] = [];
  constructor(private products: ServerProduct, private serverSearch: ServerSearch) {}

  ngOnInit() {
    this.products.getProducts().subscribe((data: porduct[]) => {
      this.dataProducts = data;
    });

    this.subscriptionSearch = this.serverSearch.searchData.subscribe(
      (value) => (this.searchData = value)
    );
    this.subscriptionShow = this.serverSearch.showSearchData.subscribe(
      (value) => (this.showSearchData = value)
    );
  }

  productsFiler() {
    let copyProduct = this.dataProducts;
    if (this.searchData&&this.showSearchData) {
      copyProduct = copyProduct.filter((item) =>
        item.name.toLocaleLowerCase().includes(this.searchData.toLocaleLowerCase())
      );
    }
    if (this.categories.length > 0) {
      copyProduct = copyProduct.filter((item) => this.categories.includes(item.category));
    }

    if (this.subCategories.length > 0) {
      copyProduct = copyProduct.filter((item) => this.subCategories.includes(item.subCategory));
    }

    switch (this.sortType) {
      case 'low-high':
        copyProduct.sort((a, b) => a.price - b.price);
        break;
      case 'high-low':
        copyProduct.sort((a, b) => b.price - a.price);
        break;

      default:
        copyProduct;
        break;
    }
    return copyProduct;
  }

  setShowFillter() {
    this.showFillter = !this.showFillter;
  }

  setcategories(event: Event) {
    const x = (event.target as HTMLInputElement).value;
    if (this.categories.includes(x)) {
      this.categories = this.categories.filter(
        (item: any) => item !== (event.target as HTMLInputElement).value
      );
    } else {
      this.categories.push((event.target as HTMLInputElement).value);
    }
  }

  setSubCategory(event: Event) {
    const x = (event.target as HTMLInputElement).value;
    if (this.subCategories.includes(x)) {
      this.subCategories = this.subCategories.filter(
        (item: any) => item !== (event.target as HTMLInputElement).value
      );
    } else {
      this.subCategories.push((event.target as HTMLInputElement).value);
    }
  }

  ngOnDestroy() {
    this.subscriptionSearch.unsubscribe();
    this.subscriptionShow.unsubscribe();
  }
}
