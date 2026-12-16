const radians = Math.PI / 180;
const radius = 172.6 * (1.15 - .038) / 2720;
const photoAspect = 1672 / 941;

function progress(start, end, t) {
  const p = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return p * p * (3 - 2 * p);
}

export function meadowTurn(t) { return progress(5.28, 5.91, t); }
// The matte controls its own easing per pixel and takes linear scroll progress.
export function meadowBlend(t) { return Math.max(0, Math.min(1, (t - 4.50) / .50)); }

// Release the few millimetres of turf compression as the lawn dissolves into the drawing.
export function turfSeat(t) {
  return progress(4.57,5.,t)*(1.-progress(5.61,5.90,t));
}

// The dock stays on the bench. Follow the dial as it lifts, travels and settles.
export function createMeadowShot(E, pivot) {
  const closeFov = 32;
  const pitch = new E.Vector3(1, 0, 0), yaw = new E.Vector3(0, 1, 0), roll = new E.Vector3(0, 0, 1);
  const orientation = new E.Quaternion().setFromAxisAngle(yaw, -.075)
    .multiply(new E.Quaternion().setFromAxisAngle(pitch, -16 * radians));
  const faceTilt = new E.Quaternion().setFromAxisAngle(roll, -.052)
    .multiply(new E.Quaternion().setFromAxisAngle(pitch, -38 * radians));
  const seated = orientation.clone().multiply(faceTilt);
  const docked = pivot.clone().add(new E.Vector3(0, -.00481, 0));
  const normalY = roll.clone().applyQuaternion(seated).y;
  const rearRimHeight = radius * (.964 * Math.sqrt(1-normalY*normalY) + .242 * normalY);
  const center = new E.Vector3(-.100, -.00391 + rearRimHeight, .157);
  const subject = new E.Vector3();
  function placeSubject(t) {
    const travel = progress(4.16, 4.49, t);
    subject.copy(docked).lerp(center, travel);
    subject.y += .057 * progress(4.03, 4.21, t) * (1-progress(4.28, 4.49, t));
  }
  const eye = new E.Vector3(), offset = new E.Vector3(), inverse = new E.Quaternion();
  const unitScale = new E.Vector3(1, 1, 1);
  const view = new E.Matrix4(), projection = new E.Matrix4();
  const closeClip = new E.Matrix4();
  const drawing = new E.Vector4();
  function closeRadius(panel, aspect) {
    const photoWidth = Math.max(panel, photoAspect / aspect);
    return Math.min(.20 * photoWidth, .32 * panel, .29 / aspect);
  }

  return {
    closeClip,
    frame(t, controls, width, height, drawingCanvas) {
      if (t <= 4.03 || t > 6) return 0;
      const weight = progress(4.03, 4.50, t);
      const aspect = E.resolution.value.x / E.resolution.value.y;
      const panel = E.featureWidth(), size = closeRadius(panel, aspect);
      const halfHeight = Math.tan(closeFov * radians / 2);
      const distance = radius / (2 * size * aspect * halfHeight);
      const offsetX = .5 - panel + .435 * panel, offsetY = .5 - .415;
      eye.set(0, 0, distance).applyQuaternion(orientation).add(center);
      // The original lens registers the meadow photograph to the ground plane.
      view.compose(eye, orientation, unitScale).invert();
      const h = .01 * halfHeight, w = h * aspect;
      projection.makePerspective(-w, w, h, -h, .01, 20);
      projection.elements[8] = -2 * offsetX;
      projection.elements[9] = 2 * offsetY;
      closeClip.multiplyMatrices(projection, view);

      if (t >= 5.28) {
        const turn = meadowTurn(t);
        drawingCanvas.getDialFrame(drawing);
        const finalDistance = radius * height / (2 * drawing.z * halfHeight);
        const range = distance * Math.pow(finalDistance / distance, turn);
        // Orbit the stationary glass until the camera looks along its normal.
        controls.quaternion.copy(orientation).slerp(seated, turn);
        controls.position.set(0, 0, range).applyQuaternion(controls.quaternion).add(center);
        controls.viewOffsetX = offsetX + (drawing.x / width - .5 - offsetX) * turn;
        controls.viewOffsetY = offsetY + (drawing.y / height - .5 - offsetY) * turn;
        controls.fov = closeFov;
        controls.zoom = 1;
        return 1;
      }
      // Orbit the subject: interpolating the eye in world space while turning
      // the lens independently makes the display sink below frame halfway up.
      placeSubject(t);
      offset.copy(controls.position).sub(subject).applyQuaternion(inverse.copy(controls.quaternion).invert());
      offset.x *= 1 - weight;
      offset.y *= 1 - weight;
      offset.z += (distance - offset.z) * weight;
      controls.quaternion.slerp(orientation, weight);
      controls.position.copy(offset).applyQuaternion(controls.quaternion).add(subject);
      controls.fov += (closeFov - controls.fov) * weight;
      controls.zoom += (1 - controls.zoom) * weight;
      controls.viewOffsetX += (offsetX - controls.viewOffsetX) * weight;
      controls.viewOffsetY += (offsetY - controls.viewOffsetY) * weight;
      return weight;
    },
    pose(disc, t) {
      if (t <= 4.03 || t > 6) return;
      placeSubject(t);
      disc.position.copy(subject);
      disc.position.y -= .0019*turfSeat(t);
      disc.quaternion.slerp(seated, progress(4.20, 4.49, t));
    }
  };
}
