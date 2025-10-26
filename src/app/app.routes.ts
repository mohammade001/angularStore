import { Routes } from '@angular/router';
import { ComponentPageHome } from './pages/component-page-home/component-page-home';
import { ComponentPageCollection } from './pages/component-page-collection/component-page-collection';
import { ComponentPageContact } from './pages/component-page-contact/component-page-contact';
import { ComponentPageAbout } from './pages/component-page-about/component-page-about';
import { CPageProduct } from './pages/c-page-product/c-page-product';
import { CPageCart } from './pages/c-page-cart/c-page-cart';
import { Page404 } from './pages/page404/page404';

export const routes: Routes = [
    {path:"", component:ComponentPageHome},
    {path:"collection", component:ComponentPageCollection},
    // {path:"contact", component:ComponentPageContact},
    // {path:"about", component:ComponentPageAbout},
    {path:"product/:id", component:CPageProduct},
    {path:"cart", component:CPageCart},
    {path:"**", component:Page404}
];
 ['Home', 'Collection', 'About', 'Contact'];