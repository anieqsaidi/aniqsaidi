// Bound the read itself. Once the fallback is visible, a late response must
// never replace content the visitor has started reading or interacting with.
export async function readPublished<T>(read: () => Promise<T>, timeout = 6000): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      read(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('CMS read timed out')), timeout);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

export async function syncContent(region: HTMLElement, load: () => Promise<void>) {
  try {
    await load();
  } catch (error) {
    console.warn('Using bundled portfolio content.', error);
  } finally {
    region.removeAttribute('data-pending');
    region.removeAttribute('aria-busy');
  }
}
