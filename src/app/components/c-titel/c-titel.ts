import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-c-titel',
  imports: [],
  templateUrl: './c-titel.html',
  styleUrl: './c-titel.css',
})
export class CTitel {
@Input() text1:string=""
@Input() text2:string=""

}
