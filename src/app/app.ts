import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CNavbar } from "./components/c-navbar/c-navbar";
import { Cfooter } from "./components/cfooter/cfooter";
import { CSearchBar } from "./components/c-search-bar/c-search-bar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CNavbar, Cfooter, CSearchBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularporojectshop');
}
