import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ServerProduct } from '../../server/server-product';
import { porduct } from '../../type';
import { CommonModule } from '@angular/common';
import { ServerSearch } from '../../server/server-search';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-c-page-product',
  imports: [CommonModule],
  templateUrl: './c-page-product.html',
  styleUrl: './c-page-product.css',
})
export class CPageProduct implements OnInit {
  productId: string = '';
  dataProducts: porduct[] = [];
  product!: porduct;
  size: string = '';
  subscription!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private serverProduct: ServerProduct,
    private serverSearch: ServerSearch
  ) {}

  ngOnInit() {
    this.route.params.subscribe((param) => {
      this.productId = param['id'];
    });
    this.serverProduct.getProducts().subscribe((data: porduct[]) => {
      this.dataProducts = data;
      const product1 = this.dataProducts.filter((item: porduct) => item.id == this.productId);
      this.product = product1[0];
    });
    this.subscription = this.serverSearch.cartItemData.subscribe((item) => console.log(item));
  }

  setSize(item: string) {
    this.size = item;
    console.log(this.size);
    
  }
  clicAddProduct() {
    this.serverSearch.cartItemUpdata(this.productId, this.size);
    console.log(this.size,this.productId);
    
  }
}
