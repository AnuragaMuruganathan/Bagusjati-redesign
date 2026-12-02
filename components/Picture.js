export default function Picture({ asset, alt, sizes = '100vw', className = '', priority = false }) {
  const largest = asset.widths.at(-1);
  const srcSet = (format) => asset.widths.map((width) => `${asset.base}-${width}.${format} ${width}w`).join(', ');

  return (
    <picture className={className}>
      {asset.formats.includes('avif') && <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />}
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={`${asset.base}-${largest}.webp`}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}
