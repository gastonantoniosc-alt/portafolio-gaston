async function loadHomeImage() {
  const image = document.getElementById('home-image');

  if (!image) return;

  const endpoint = new URL(
    'https://2kbp7xos.api.sanity.io/v2025-02-19/data/query/production'
  );

  endpoint.searchParams.set(
    'query',
    '*[_type == "homeImage" && defined(image.asset)] | order(_updatedAt desc)[0]{alt, "url": image.asset->url}'
  );

  try {
    const response = await fetch(endpoint, {
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }

    const { result } = await response.json();

    if (!result?.url) return;

    image.alt = result.alt || '';
    image.src = result.url + '?w=600&auto=format';

    await image.decode();

    image.hidden = false;

  } catch (error) {
    console.error('No se pudo cargar la imagen de Sanity', error);
  }
}

loadHomeImage();