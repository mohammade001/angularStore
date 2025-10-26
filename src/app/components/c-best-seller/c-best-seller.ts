import { Component } from '@angular/core';
import { CTitel } from "../c-titel/c-titel";
import { CProductItem } from "../c-product-item/c-product-item";
import { ServerProduct } from '../../server/server-product';

@Component({
  selector: 'app-c-best-seller',
  imports: [CTitel, CProductItem],
  templateUrl: './c-best-seller.html',
  styleUrl: './c-best-seller.css',
})
export class CBestSeller {
 dataProducts: any=[]
  constructor(private products: ServerProduct) {}

  ngOnInit() {
    this.products.getProducts().subscribe((data) => {
      this.dataProducts=data

      this.dataProducts = this.dataProducts.filter((item:any) => item.bestseller).slice(0,5);
      
    });
  }
 
}
