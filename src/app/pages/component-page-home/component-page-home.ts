import { Component } from '@angular/core';
import { ComponentHero } from '../../components/component-hero/component-hero';
import { ComponentlatestCollection } from "../../components/componentlatest-collection/componentlatest-collection";
import { CBestSeller } from "../../components/c-best-seller/c-best-seller";

@Component({
  selector: 'app-component-page-home',
  imports: [ComponentHero, ComponentlatestCollection, CBestSeller],
  templateUrl: './component-page-home.html',
  styleUrl: './component-page-home.css',
})
export class ComponentPageHome {

}
