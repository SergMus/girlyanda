import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { priceLabel, variantLabel } from '../../catalog/products';
import { IconComponent } from '../../shared/icons/icons.component';
import { CartStore } from '../cart.store';
import { ORDER_TERMS } from '../order-terms';

@Component({
  imports: [RouterLink, IconComponent],
  templateUrl: './cart.page.html',
  styleUrl: './cart.page.scss',
})
export class CartPage {
  readonly cart = inject(CartStore);

  readonly priceLabel = priceLabel;
  readonly variantLabel = variantLabel;
  readonly orderTerms = ORDER_TERMS;
}
