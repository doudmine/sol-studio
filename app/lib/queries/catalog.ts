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
      }
    }
    collections(first: 10) { nodes { handle } }
  }
`);

export const HOME_QUERY = gql(
  `query SolHome {
    shop { id name }
    products(first: 60) { nodes { ...SolProductFields } }
    collections(first: 20) { nodes { ...SolCollectionFields } }
  }`,
  [PRODUCT_FIELDS, COLLECTION_FIELDS, IMAGE_FIELDS],
);

export const COLLECTIONS_QUERY = gql(
  `query SolCollections {
    collections(first: 50) { nodes { ...SolCollectionFields } }
  }`,
  [COLLECTION_FIELDS, IMAGE_FIELDS],
);

export const COLLECTION_QUERY = gql(
  `query SolCollection($handle: String!) {
    collection(handle: $handle) {
      ...SolCollectionFields
      products(first: 100) { nodes { ...SolProductFields } }
    }
  }`,
  [PRODUCT_FIELDS, COLLECTION_FIELDS, IMAGE_FIELDS],
);

export const PRODUCT_QUERY = gql(
  `query SolProduct($handle: String!) {
    product(handle: $handle) { ...SolProductFields }
  }`,
  [PRODUCT_FIELDS, IMAGE_FIELDS],
);

export const RECOMMENDATIONS_QUERY = gql(
  `query SolRecommendations($productId: ID!) {
    productRecommendations(productId: $productId) { ...SolProductFields }
  }`,
  [PRODUCT_FIELDS, IMAGE_FIELDS],
);

export const SEARCH_QUERY = gql(
  `query SolSearch($query: String!) {
    search(query: $query, first: 60) {
      nodes { ... on Product { ...SolProductFields } }
    }
  }`,
  [PRODUCT_FIELDS, IMAGE_FIELDS],
);
