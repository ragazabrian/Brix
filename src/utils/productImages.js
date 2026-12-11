/* Brix Platform · OFCI Industrial Equipment Product Photography Resolver
 * Maps Switchgear, Busway, UPS, Liquid Cooling CDUs, Adiabatic Chillers & Standby Generators to studio hardware images
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */

export const PRODUCT_IMAGES = {
  switchgear: "./products/mv-switchgear.jpg",
  cdu: "./products/liquid-cdu.jpg",
  chiller: "./products/adiabatic-chiller.jpg",
  generator: "./products/standby-generator.jpg"
};

export function getProductImage(itemOrText = "") {
  const hay = typeof itemOrText === "string"
    ? itemOrText.toLowerCase()
    : `${itemOrText?.name || ""} ${itemOrText?.item || ""} ${itemOrText?.code || ""} ${itemOrText?.discipline || ""} ${itemOrText?.equipment || ""}`.toLowerCase();

  if (hay.includes("cdu") || hay.includes("liquid") || hay.includes("bx-200") || hay.includes("rack") || hay.includes("-lc-")) {
    return PRODUCT_IMAGES.cdu;
  }
  if (hay.includes("chiller") || hay.includes("adiabatic") || hay.includes("cra") || hay.includes("mechanical") || hay.includes("-me-")) {
    return PRODUCT_IMAGES.chiller;
  }
  if (hay.includes("gen") || hay.includes("diesel") || hay.includes("turbine") || hay.includes("power gen") || hay.includes("-gn-")) {
    return PRODUCT_IMAGES.generator;
  }
  return PRODUCT_IMAGES.switchgear;
}
