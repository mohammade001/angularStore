import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-c-product-item',
  imports: [RouterLink],
  templateUrl: './c-product-item.html',
  styleUrl: './c-product-item.css',
})
export class CProductItem {
  @Input() productItem:any={}
  
}
