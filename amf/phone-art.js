// Individual original-resolution exports can fall back to the smaller local asset.
export function loadPhoneArt(path, scale = 2) {
  async function decode(folder) {
    const image = new Image();
    image.src = new URL('./phone-screen-art/' + folder + path, import.meta.url).href;
    await image.decode();
    return image;
  }
  return scale === 3 ? decode('hq/').catch(() => decode('')) : decode('');
}
