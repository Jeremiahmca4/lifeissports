"use client";

import { createCartStore } from "@lis/commerce";

/**
 * This brand's cart, persisted under its own localStorage key so it never
 * collides with another Life Is Sports brand's cart in the same browser.
 */
export const useCartStore = createCartStore("lis-golf-cart");
