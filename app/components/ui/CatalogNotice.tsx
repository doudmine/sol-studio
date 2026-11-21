/** Non-blocking notice when the Storefront API returns partial data. */
export function CatalogNotice({ errors }: { errors: string[] }) {
  if (errors.length === 0) return null;
  return (
    <div className="shell pt-28" role="status">
      <p className="micro text-terracotta-ink">Storefront notice</p>
      <p className="text-xs text-charcoal/65 mt-2 max-w-2xl">
        Some catalog data could not be loaded: {errors[0]}. Showing the available surfaces.
      </p>
    </div>
  );
}
