/**
 * Imports the original SŌL catalog into a Shopify development store.
 *
 * Usage:
 *   node --env-file=.env scripts/import-sol-catalog.mjs
 *
 * Required env:
 *   PUBLIC_STORE_DOMAIN=your-store.myshopify.com
 *   ADMIN_API_TOKEN=shpat_...        (Admin API token with write_products,
 *                                    write_content, write_publications)
 *
 * The catalog is read from git history (ac547b5) so no local product copies
 * are reintroduced into the app source.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const SHOP = process.env.PUBLIC_STORE_DOMAIN;
const DRY_RUN = process.argv.includes('--dry-run');
let TOKEN = process.env.ADMIN_API_TOKEN;

if (!DRY_RUN && !TOKEN) {
  // Client credentials grant for apps on stores in your own organization.
  const clientId = process.env.SHOPIFY_CLIENT_ID;
  const clientSecret = process.env.SHOPIFY_CLIENT_SECRET;
  if (!SHOP || !clientId || !clientSecret) {
    throw new Error('Set PUBLIC_STORE_DOMAIN and either ADMIN_API_TOKEN or SHOPIFY_CLIENT_ID/SHOPIFY_CLIENT_SECRET');
  }
  const response = await fetch(`https://${SHOP}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  const auth = await response.json();
  if (!response.ok || !auth.access_token) {
    throw new Error(`Token request failed (${response.status}): ${JSON.stringify(auth)}`);
  }
  TOKEN = auth.access_token;
  const granted = String(auth.scope ?? '').split(',').map((scope) => scope.trim());
  const missing = ['write_products', 'write_publications'].filter(
    (scope) => !granted.includes(scope) && !(scope.startsWith('write_') && granted.includes(`read_${scope.slice(6)}`)),
  );
  if (missing.length) throw new Error(`App is missing Admin scopes: ${missing.join(', ')} (granted: ${auth.scope})`);
  console.log(`Admin access token acquired (scopes: ${auth.scope})`);
}

if (!DRY_RUN && (!SHOP || !TOKEN)) throw new Error('Store domain and Admin credentials are required');

const ADMIN_URL = `https://${SHOP}/admin/api/2026-10/graphql.json`;
const HISTORY_COMMIT = 'ac547b5';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function admin(query, variables = {}) {
  let lastError;
  for (let attempt = 0; attempt < 4; attempt++) {
    const response = await fetch(ADMIN_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'X-Shopify-Access-Token': TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });
    const json = await response.json();
    if (response.ok) {
      if (json.errors?.length) throw new Error(JSON.stringify(json.errors));
      return json.data;
    }
    lastError = new Error(`Admin API ${response.status}: ${JSON.stringify(json)}`);
    if (response.status === 429) {
      await sleep(1000 * (attempt + 1));
      continue;
    }
    throw lastError;
  }
  throw lastError;
}

function assertUserErrors(payload, context) {
  const errors = payload?.userErrors ?? [];
  if (errors.length) throw new Error(`${context}: ${errors.map((e) => e.message).join('; ')}`);
}

// ---- load historical catalog into memory -----------------------------------

const tempDir = mkdtempSync(join(tmpdir(), 'sol-catalog-'));
try {
  for (const name of ['products.ts', 'collections.ts', 'media.ts']) {
    const source = execFileSync(
      'git',
      ['show', `${HISTORY_COMMIT}:src/data/${name}`],
      { cwd: new URL('..', import.meta.url).pathname, encoding: 'utf8' },
    );
    writeFileSync(join(tempDir, name), source);
  }

  const result = await build({
    stdin: {
      contents: `
        export { products } from './products.ts';
        export { collections } from './collections.ts';
      `,
      resolveDir: tempDir,
      sourcefile: 'entry.ts',
      loader: 'ts',
    },
    bundle: true,
    platform: 'node',
    format: 'esm',
    write: false,
    logLevel: 'silent',
  });
  const code = result.outputFiles[0].text;
  const { products, collections } = await import(
    `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`
  );
  console.log(`Loaded ${products.length} products and ${collections.length} collections from git history`);

  if (DRY_RUN) {
    console.log('DRY RUN — no Admin API calls made');
    console.log(products.map((p) => `${p.handle}: ${p.variants.length} variants, €${p.variants[0].price.amount}`).join('\n'));
    process.exit(0);
  }

  // ---- metafield definitions ------------------------------------------------

  const definitions = [
    ['custom', 'material', 'Material', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'finish', 'Default finish', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'dimensions', 'Dimensions', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'thickness', 'Thickness', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'application', 'Application', 'list.single_line_text_field', 'PRODUCT'],
    ['custom', 'origin', 'Origin', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'texture', 'Texture', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'color_family', 'Colour family', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'surface', 'Surface', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'tone', 'Tone', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'pricing_unit', 'Pricing unit', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'water_absorption', 'Water absorption', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'slip_resistance', 'Slip resistance', 'single_line_text_field', 'PRODUCT'],
    ['custom', 'variant_finish', 'Variant finish', 'single_line_text_field', 'PRODUCTVARIANT'],
    ['custom', 'coverage_per_box', 'Coverage per box (m²)', 'number_decimal', 'PRODUCTVARIANT'],
    ['custom', 'tiles_per_box', 'Tiles per box', 'number_integer', 'PRODUCTVARIANT'],
  ];

  const DEF_CREATE = `
    mutation CreateDefinition($definition: MetafieldDefinitionInput!) {
      metafieldDefinitionCreate(definition: $definition) {
        createdDefinition { id }
        userErrors { field message }
      }
    }`;

  for (const [namespace, key, name, type, ownerType] of definitions) {
    const data = await admin(DEF_CREATE, {
      definition: { namespace, key, name, type, ownerType, access: { storefront: 'PUBLIC_READ' } },
    });
    const errors = data.metafieldDefinitionCreate.userErrors;
    const duplicate = errors.some((e) => /already exists|taken|in use/i.test(e.message));
    if (errors.length && !duplicate) throw new Error(`Definition ${key}: ${JSON.stringify(errors)}`);
    console.log(`metafield ${ownerType}.${namespace}.${key}: ${duplicate ? 'exists' : 'created'}`);
  }

  // ---- collections ----------------------------------------------------------

  const pubs = await admin(`query { publications(first: 20) { nodes { id name } } }`);
  const publicationIds = pubs.publications.nodes.map((node) => node.id);
  console.log(`publications: ${publicationIds.length}`);

  const PUBLISH = `mutation Publish($id: ID!, $input: [PublicationInput!]!) {
    publishablePublish(id: $id, input: $input) {
      userErrors { field message }
    }
  }`;

  const collectionIds = new Map();
  const FIND_COLLECTION = `query FindCollection($handle: String!) {
    collections(first: 1, query: $handle) { nodes { id handle } }
  }`;
  const CREATE_COLLECTION = `mutation CreateCollection($input: CollectionInput!) {
    collectionCreate(input: $input) {
      collection { id handle }
      userErrors { field message }
    }
  }`;

  for (const collection of collections) {
    const found = await admin(FIND_COLLECTION, { handle: `handle:${collection.handle}` });
    let id = found.collections.nodes[0]?.id;
    if (!id) {
      const created = await admin(CREATE_COLLECTION, {
        input: {
          handle: collection.handle,
          title: collection.title,
          descriptionHtml: `<p>${collection.description.replace(/\n/g, ' ')}</p>`,
          ...(collection.image?.url ? { image: { src: collection.image.url } } : {}),
        },
      });
      assertUserErrors(created.collectionCreate, `collection ${collection.handle}`);
      id = created.collectionCreate.collection.id;
    }
    collectionIds.set(collection.handle, id);
    for (const publicationId of publicationIds) {
      const published = await admin(PUBLISH, { id, input: [{ publicationId }] });
      const errors = published.publishablePublish?.userErrors ?? [];
      if (errors.length) console.warn(`publish collection ${collection.handle}: ${errors.map((e) => e.message).join('; ')}`);
    }
    console.log(`collection ${collection.handle}: ${id}`);
  }

  // ---- products -------------------------------------------------------------

  const CREATE_PRODUCT = `mutation CreateProduct($input: ProductCreateInput!, $media: [CreateMediaInput!]) {
    productCreate(product: $input, media: $media) {
      product {
        id
        handle
        options { id name }
        variants(first: 1) { nodes { id } }
      }
      userErrors { field message }
    }
  }`;

  const CREATE_VARIANTS = `mutation CreateVariants($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
    productVariantsBulkCreate(productId: $productId, variants: $variants, strategy: REMOVE_STANDALONE_VARIANT) {
      productVariants { id title sku }
      userErrors { field message }
    }
  }`;

  const UPDATE_VARIANTS = `mutation UpdateVariants($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
    productVariantsBulkUpdate(productId: $productId, variants: $variants) {
      productVariants { id title sku }
      userErrors { field message }
    }
  }`;

  const FIND_PRODUCT = `query FindProduct($query: String!) {
    products(first: 1, query: $query) { nodes { id handle } }
  }`;

  const summary = [];

  for (const product of products) {
    const existing = await admin(FIND_PRODUCT, { query: `handle:${product.handle}` });
    if (existing.products.nodes.length) {
      console.log(`product ${product.handle}: already exists, skipped`);
      summary.push({ handle: product.handle, id: existing.products.nodes[0].id, skipped: true });
      continue;
    }

    const mf = product.metafields;
    const productMetafields = [
      ['material', 'single_line_text_field', mf.material ?? ''],
      ['finish', 'single_line_text_field', mf.finish ?? ''],
      ['dimensions', 'single_line_text_field', mf.dimensions ?? ''],
      ['thickness', 'single_line_text_field', mf.thickness ?? ''],
      ['application', 'list.single_line_text_field', JSON.stringify(mf.application ?? [])],
      ['origin', 'single_line_text_field', mf.origin ?? ''],
      ['texture', 'single_line_text_field', mf.texture ?? ''],
      ['color_family', 'single_line_text_field', mf.colorFamily ?? ''],
      ['surface', 'single_line_text_field', mf.surface ?? ''],
      ['tone', 'single_line_text_field', mf.tone ?? 'mid'],
      ['pricing_unit', 'single_line_text_field', mf.pricingUnit ?? 'area'],
      ['water_absorption', 'single_line_text_field', mf.waterAbsorption ?? ''],
      ['slip_resistance', 'single_line_text_field', mf.slipResistance ?? ''],
    ]
      .filter(([, , value]) => value !== '')
      .map(([key, type, value]) => ({ namespace: 'custom', key, type, value }));

    const input = {
      title: product.title,
      handle: product.handle,
      descriptionHtml: `<p>${product.description.replace(/\n/g, ' ')}</p>`,
      productType: product.productType,
      vendor: product.vendor || 'SŌL Atelier',
      status: 'ACTIVE',
      tags: product.tags ?? [],
      productOptions: product.options.map((option) => ({
        name: option.name,
        values: option.values.map((value) => ({ name: value })),
      })),
      metafields: productMetafields,
      collectionsToJoin: product.collections
        .map((handle) => collectionIds.get(handle))
        .filter(Boolean),
    };

    const media = product.images.slice(0, 4).map((image) => ({
      originalSource: image.url,
      alt: image.altText ?? product.title,
      mediaContentType: 'IMAGE',
    }));

    const created = await admin(CREATE_PRODUCT, { input, media });
    assertUserErrors(created.productCreate, `product ${product.handle}`);
    const productId = created.productCreate.product.id;

    for (const publicationId of publicationIds) {
      const published = await admin(PUBLISH, {
        id: productId,
        input: [{ publicationId }],
      });
      const errors = published.publishablePublish?.userErrors ?? [];
      if (errors.length) console.warn(`publish ${product.handle}: ${errors.map((e) => e.message).join('; ')}`);
    }

    const coverage = String(mf.coveragePerBox ?? 1.44);
    const tiles = String(mf.piecesPerBox ?? 1);
    const variantMetafields = [
      { namespace: 'custom', key: 'coverage_per_box', type: 'number_decimal', value: coverage },
      { namespace: 'custom', key: 'tiles_per_box', type: 'number_integer', value: tiles },
    ];

    if (product.variants.length > 1) {
      const variants = product.variants.map((variant) => ({
        optionValues: variant.selectedOptions.map((option) => ({
          name: option.value,
          optionName: option.name,
        })),
        price: variant.price.amount,
        inventoryItem: { sku: variant.sku },
        inventoryPolicy: 'CONTINUE',
        metafields: [
          ...variantMetafields,
          ...(variant.metafields?.coveragePerBox
            ? [{
                namespace: 'custom',
                key: 'coverage_per_box',
                type: 'number_decimal',
                value: String(variant.metafields.coveragePerBox),
              }]
            : []),
        ],
      }));
      const bulk = await admin(CREATE_VARIANTS, { productId, variants });
      assertUserErrors(bulk.productVariantsBulkCreate, `variants ${product.handle}`);
    } else {
      const first = created.productCreate.product.variants.nodes[0];
      if (first) {
        const update = await admin(UPDATE_VARIANTS, {
          productId,
          variants: [{
            id: first.id,
            price: product.variants[0].price.amount,
            inventoryItem: { sku: product.variants[0].sku },
            inventoryPolicy: 'CONTINUE',
            metafields: variantMetafields,
          }],
        });
        assertUserErrors(update.productVariantsBulkUpdate, `variant ${product.handle}`);
      }
    }

    summary.push({ handle: product.handle, id: productId, variants: product.variants.length });
    console.log(`product ${product.handle}: created (${product.variants.length} variants)`);
    await sleep(250);
  }

  console.log('\nIMPORT COMPLETE');
  console.log(JSON.stringify(summary, null, 2));
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
