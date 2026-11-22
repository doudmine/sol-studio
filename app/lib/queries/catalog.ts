import { gql } from '@shopify/hydrogen';

/** Storefront API documents. Server-only: imported by catalog-adapter.server.ts only. */

export const IMAGE_FIELDS = gql(`
  fragment SolImageFields on Image {
    id
    url
    altText
    width
    height
  }
`);

export const COLLECTION_FIELDS = gql(`
  fragment SolCollectionFields on Collection {
    id
    handle
    title
    description
    image { ...SolImageFields }
  }
`);

export const PRODUCT_FIELDS = gql(`
  fragment SolProductFields on Product {
    id
    handle
    title
    description
    descriptionHtml
    productType
    vendor
    tags
    availableForSale
    featuredImage { ...SolImageFields }
    images(first: 8) { nodes { ...SolImageFields } }
    priceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    options { name values }
    material: metafield(namespace: "custom", key: "material") { value }
    finish: metafield(namespace: "custom", key: "finish") { value }
    dimensions: metafield(namespace: "custom", key: "dimensions") { value }
    thickness: metafield(namespace: "custom", key: "thickness") { value }
    application: metafield(namespace: "custom", key: "application") { value }
    origin: metafield(namespace: "custom", key: "origin") { value }
    texture: metafield(namespace: "custom", key: "texture") { value }
    colorFamily: metafield(namespace: "custom", key: "color_family") { value }
    surface: metafield(namespace: "custom", key: "surface") { value }
    tone: metafield(namespace: "custom", key: "tone") { value }
    pricingUnit: metafield(namespace: "custom", key: "pricing_unit") { value }
    waterAbsorption: metafield(namespace: "custom", key: "water_absorption") { value }
    slipResistance: metafield(namespace: "custom", key: "slip_resistance") { value }
    variants(first: 100) {
      nodes {
        id
        title
        sku
        availableForSale
        selectedOptions { name value }
        image { ...SolImageFields }
        price { amount currencyCode }
        compareAtPrice { amount currencyCode }
        variantFinish: metafield(namespace: "custom", key: "variant_finish") { value }
        coveragePerBox: metafield(namespace: "custom", key: "coverage_per_box") { value }
        tilesPerBox: metafield(namespace: "custom", key: "tiles_per_box") { value }
      }
    }
    collections(first: 10) { nodes { handle } }
  }
`);

/** $country / $language are auto-injected from the request context's locale. */
export const HOME_QUERY = gql(
  `query SolHome($country: CountryCode, $language: LanguageCode)
   @inContext(country: $country, language: $language) {
    shop { id name }
    products(first: 60) { nodes { ...SolProductFields } }
    collections(first: 20) { nodes { ...SolCollectionFields } }
  }`,
  [PRODUCT_FIELDS, COLLECTION_FIELDS, IMAGE_FIELDS],
);

export const COLLECTIONS_QUERY = gql(
  `query SolCollections($country: CountryCode, $language: LanguageCode)
   @inContext(country: $country, language: $language) {
    collections(first: 50) { nodes { ...SolCollectionFields } }
  }`,
  [COLLECTION_FIELDS, IMAGE_FIELDS],
);

export const COLLECTION_QUERY = gql(
  `query SolCollection($handle: String!, $country: CountryCode, $language: LanguageCode)
   @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      ...SolCollectionFields
      products(first: 100) { nodes { ...SolProductFields } }
    }
  }`,
  [PRODUCT_FIELDS, COLLECTION_FIELDS, IMAGE_FIELDS],
);

export const PRODUCT_QUERY = gql(
  `query SolProduct($handle: String!, $country: CountryCode, $language: LanguageCode)
   @inContext(country: $country, language: $language) {
    product(handle: $handle) { ...SolProductFields }
  }`,
  [PRODUCT_FIELDS, IMAGE_FIELDS],
);

export const RECOMMENDATIONS_QUERY = gql(
  `query SolRecommendations($productId: ID!, $country: CountryCode, $language: LanguageCode)
   @inContext(country: $country, language: $language) {
    productRecommendations(productId: $productId) { ...SolProductFields }
  }`,
  [PRODUCT_FIELDS, IMAGE_FIELDS],
);

export const SEARCH_QUERY = gql(
  `query SolSearch($query: String!, $country: CountryCode, $language: LanguageCode)
   @inContext(country: $country, language: $language) {
    search(query: $query, first: 60) {
      nodes { ... on Product { ...SolProductFields } }
    }
  }`,
  [PRODUCT_FIELDS, IMAGE_FIELDS],
);
