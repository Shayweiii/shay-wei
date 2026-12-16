// Meters in the authored scene, shared with its projected construction drawing.
export const phoneSize = Object.freeze({
  length: .118,
  width: .0567,
  radius: .0085,
  screenInset: .00135,
  frontY: .0175,
  originalDiameter: .08985921
});

// The tracing and the WebGL camera both read this first-shot framing.
export const phoneFrame = { zoom: 1, offset: .132 };

// Older cached scene bundles request these two portrait-only exports.
export { phoneFrame as mobilePhoneFrame };
export function fitMobilePhone(width, height) {
  fitOpeningPhone(width, height, true);
}

let lastWidth = 0, lastHeight = 0, lastMobile;
export function fitOpeningPhone(width, height, mobile) {
  if (width === lastWidth && height === lastHeight && mobile === lastMobile) return;
  if (lastMobile !== mobile) {
    phoneFrame.zoom = mobile ? .66 : 1;
    phoneFrame.offset = mobile ? .006 : .132;
  }
  const content = document.querySelector('#hero .section__inner');
  const copy = document.getElementById('hero-copy').getBoundingClientRect();
  const card = document.getElementById('hero-card').getBoundingClientRect();
  if (!copy.height || !card.height || !height) return;
  const origin = content.getBoundingClientRect().top;
  const projectedLength = height * .42 * phoneSize.length / phoneSize.originalDiameter;
  if (!mobile) {
    const centerY = height * .632;
    const gutter = Math.max(8, height * .025);
    const logo = document.getElementById('hero-logo-ref').getBoundingClientRect();
    const halfWidth = projectedLength * phoneSize.width / phoneSize.length / 2;
    const top = logo.right > width / 2 - halfWidth ? logo.bottom - origin + gutter : gutter;
    const roomY = Math.min(centerY - top, height - gutter - centerY);
    const roomX = Math.min(copy.left - width / 2, width / 2 - card.right) - gutter;
    phoneFrame.offset = .132;
    phoneFrame.zoom = Math.min(1, 2 * roomY / projectedLength, roomX / halfWidth);
    if (phoneFrame.zoom <= 0) phoneFrame.zoom = 1;
    lastWidth = width; lastHeight = height; lastMobile = mobile;
    return;
  }
  const padding = 9;
  const top = copy.bottom - origin + padding, bottom = card.top - origin - padding;
  if (!(bottom > top && height > 0)) return;
  // The template splits the copy again after the model loads. Reframing on that
  // second pass would make the construction drawing jump during the reveal.
  lastWidth = width; lastHeight = height; lastMobile = mobile;
  phoneFrame.zoom = Math.min(.66, (bottom - top) / projectedLength);
  const half = projectedLength * phoneFrame.zoom / 2;
  const center = Math.max(top + half, Math.min(height * .506, bottom - half));
  phoneFrame.offset = center / height - .5;
}
