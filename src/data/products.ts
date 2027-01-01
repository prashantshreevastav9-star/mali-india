import type { Product } from '../types';
import {
  APOTHECARY_INPUTS,
  COMBO_PACKS,
  FEATURED_STORE_PRODUCTS,
  PRODUCT_CATEGORIES,
} from './coreProducts';
import { INDIAN_PLANTS } from './indianPlants';

export {
  APOTHECARY_INPUTS,
  COMBO_PACKS,
  FEATURED_STORE_PRODUCTS,
  PRODUCT_CATEGORIES,
};

// Full unified catalog (4 combo packs + 9 apothecary inputs + 177 Indian live plants = 190 items)
export const PRODUCTS: Product[] = [...COMBO_PACKS, ...APOTHECARY_INPUTS, ...INDIAN_PLANTS];
