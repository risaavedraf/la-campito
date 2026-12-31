// @ts-check
/**
 * Tipos del dominio del menú digital.
 * Este archivo no genera código en runtime: solo documenta la forma de los datos.
 *
 * @typedef {'gluten' | 'lactosa' | 'huevo' | 'frutos_secos' | 'soja' | 'pescado' | 'marisco' | 'sesamo' | 'apio' | 'mostaza' | 'sulfitos'} AllergenId
 * @typedef {{ id: string, label: string, icon?: string, note?: string }} Category
 * @typedef {{
 *   id: string,
 *   name: string,
 *   description: string,
 *   price: number,
 *   category: string,
 *   allergens?: AllergenId[],
 *   tags?: string[],
 *   image?: string,
 *   available?: boolean,
 *   featured?: boolean
 * }} Dish
 * @typedef {{ name: string, tagline: string, currency: string, locale: string, hours?: string, address?: string, phone?: string }} RestaurantInfo
 * @typedef {{ restaurant: RestaurantInfo, categories: Category[], dishes: Dish[], allergenLegend: Record<string, string> }} MenuData
 */
export {};
