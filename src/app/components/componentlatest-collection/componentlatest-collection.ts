import { Component } from '@angular/core';
import { CTitel } from "../c-titel/c-titel";
import { CProductItem } from "../c-product-item/c-product-item";
import { ServerProduct } from '../../server/server-product';
import { porduct } from '../../type';

@Component({
  selector: 'app-componentlatest-collection',
  imports: [CTitel, CProductItem],
  templateUrl: './componentlatest-collection.html',
  styleUrl: './componentlatest-collection.css',
})
export class ComponentlatestCollection {
  dataProducts:porduct[]=[]
  constructor(private products: ServerProduct) {}

  ngOnInit() {
    this.products.getProducts().subscribe((data:porduct[]) => {
      this.dataProducts=data


      this.dataProducts=this.dataProducts.slice(0,10)
      
    });
  }
  
}
