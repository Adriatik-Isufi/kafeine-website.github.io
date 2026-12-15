/**
 * Menu data — source of truth is data/menu.csv (edit that file only).
 *
 * menu.generated.json is created automatically when you run dev/build.
 * Do not edit the .json by hand — the website just needs it to load the CSV data.
 *
 * Columns in menu.csv:
 *   category   espresso | icedCoffee | teas | smoothies | milkshakes |
 *              granitas | softDrinks | food | salads | bakery
 *   name       item name on the site
 *   small      S price (1.50 or 1,50 — both fine; € added automatically)
 *   medium     M price (leave blank if not sold)
 *   large      L price
 *   double     double-shot price (espresso)
 *   name_en    optional English name, shown when the site is switched to EN
 *              (blank → `name` is used in both languages)
 *
 * All prices blank → the item is listed with "coming soon" instead of a price.
 *
 * No photos needed in the CSV. Category mood photos live in menu-images.ts.
 * Missing category photos → placeholder. Site still works.
 */

import menuData from "./menu.generated.json"
import { categoryImages } from "./menu-images"

export type MenuCategoryId =
  | "espresso"
  | "icedCoffee"
  | "teas"
  | "smoothies"
  | "milkshakes"
  | "granitas"
  | "softDrinks"
  | "food"
  | "salads"
  | "bakery"

export type MenuItemPrices = {
  small?: string
  medium?: string
  large?: string
  double?: string
}

export type MenuItem = {
  name: string
  /** English name (from the optional name_en column) */
  nameEn?: string
  /** Empty when the item has no price yet ("coming soon") */
  prices: MenuItemPrices
}

export const MENU_CATEGORY_IDS: MenuCategoryId[] = [
  "espresso",
  "icedCoffee",
  "teas",
  "smoothies",
  "milkshakes",
  "granitas",
  "softDrinks",
  "food",
  "salads",
  "bakery",
]

/**
 * Tabs that stay visible even with no items yet — they show a "coming soon" note.
 * Salads: printed QR codes link to www.kafeine-ks.com/menu/salads/ (→ /#salads), so the tab must exist.
 */
const SHOW_WHEN_EMPTY: MenuCategoryId[] = ["salads"]

const FALLBACK_IMAGE = "/placeholder.svg"

export const menuItems: Record<MenuCategoryId, MenuItem[]> = menuData.items as Record<
  MenuCategoryId,
  MenuItem[]
>

/** Categories that currently have at least one item (empty CSV sections hide their tab, except SHOW_WHEN_EMPTY). */
export function getActiveCategories(): MenuCategoryId[] {
  return MENU_CATEGORY_IDS.filter(
    (id) => (menuItems[id]?.length ?? 0) > 0 || SHOW_WHEN_EMPTY.includes(id),
  )
}

/** True once menu-images.ts lists at least one photo for the category. */
export function hasCategoryPhotos(category: MenuCategoryId): boolean {
  return (categoryImages[category] ?? []).some(Boolean)
}

/**
 * Gallery for a category tab (from menu-images.ts).
 * Always at least one path so carousels never crash.
 */
export function getCategoryGallery(category: MenuCategoryId): string[] {
  const moodPhotos = (categoryImages[category] ?? []).filter(Boolean)
  return moodPhotos.length > 0 ? moodPhotos : [FALLBACK_IMAGE]
}
