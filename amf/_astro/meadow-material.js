export const meadowGLSL = `
uniform float uMeadowTime;
uniform vec4 uDetailBasis;


float meadowSeed(vec2 cell) {
  vec3 v = fract(cell.xyx * vec3(.1031, .1030, .0973));
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z);
}

// The original continuous meadow reveal, registered to the two contact areas in the photo.
float meadowCoverage(vec2 uv, float progress) {
  vec2 ground = uv * vec2(1., 941./1672.);
  vec2 grid = ground * 5.8;
  vec2 cell = floor(grid), f = fract(grid);
  f = f*f*(3. - 2.*f);
  float density = mix(mix(meadowSeed(cell), meadowSeed(cell + vec2(1.,0.)), f.x),
                      mix(meadowSeed(cell + vec2(0.,1.)), meadowSeed(cell + 1.), f.x), f.y);
  vec2 aspect = vec2(.84, 1.48);
  float distanceToRoot = min(length((ground - vec2(.37,.125))*aspect),
                             length((ground - vec2(.60,.116))*aspect));
  float spread = .015 + .46*smoothstep(.012, .46, distanceToRoot)
                      + .125*smoothstep(.16, .47, ground.y) + .057*density;
  return smoothstep(spread + .095, spread + .33, progress);
}

vec3 meadowColor(vec2 uv, vec2 force) {
  vec2 p = vec2(uv.x, 1. - uv.y);
  vec3 original = texture2D(uField, uv).rgb;
  // The out-of-focus shoe stays still. Warm grass tips catch more wind than their roots.
  float shoe = smoothstep(.98, 1.12, length((p - vec2(1.005, .256)) / vec2(.145, .152)));
  vec3 srgb = pow(max(original, 0.), vec3(1. / 2.2));
  float grass = shoe * smoothstep(.012, .12, srgb.g - srgb.b);
  vec2 direction = vec2(-.92, .39);
  vec2 crosswind = vec2(-direction.y, direction.x);
  vec2 ground = p * vec2(1., 941. / 1672.);
  float along = dot(ground, direction), across = dot(ground, crosswind);
  float front = sin(7.3 * along + 2.2 * sin(7. * across) - 1.19 * uMeadowTime);
  float gust = smoothstep(-.72, .81, front);
  float phase = 14. * along + 1.5 * sin(19. * across + 3.7 * along);
  float sway = (.29 + .71 * gust) * sin(phase - 1.71 * uMeadowTime);
  float recovery = .13 * sin(24. * along + 10. * across - 2.26 * uMeadowTime);
  float focus = mix(.58, 1.20, smoothstep(.25, .85, p.y));
  float flexibility = mix(.15, 1., smoothstep(.13, .57, dot(srgb, vec3(.24,.64,.12))));
  vec2 wind = direction * ((sway + recovery) * .0037 * focus)
            + crosswind * (.00072 * gust * sin(.85 * phase + .77 * uMeadowTime));
  // Still use the scene's brush with its native viewport and pointer coordinates.
  vec2 bent = uv - wind * flexibility * grass * vec2(1., -1672. / 941.)
                 + grassBend(uv, original, grass, force);
  vec3 color = texture2D(uField, clamp(bent, 0., 1.)).rgb;
  float tip = gust * sway * grass * flexibility * .023;
  return color * (1. + vec3(.92, 1., .72) * 2.2 * tip);
}

// Beyond the edges of the close photograph, sample grass-only areas from
// that same lawn. Each clump has a fixed position in metres on the ground.
vec3 meadowPatch(vec2 cell, vec2 offset, vec2 force) {
  float angle = (meadowSeed(cell) - .5)*1.45;
  float cs = cos(angle), sn = sin(angle);
  vec2 crop = mix(vec2(.24,.33),vec2(.74,.54),vec2(meadowSeed(cell+17.),meadowSeed(cell-8.)));
  offset.x *= step(.5,meadowSeed(cell+63.))*2.-1.;
  vec2 uv = crop + mat2(cs,sn,-sn,cs)*(offset*vec2(.32,.28))*(.88+.25*meadowSeed(cell+31.));
  uv.y = min(uv.y,.68);
  return meadowColor(uv, force);
}

// The middle of each clump is fully weighted. Sample neighbours only in seams.
vec3 meadowRow(vec2 cell, vec2 offset, float blend, vec2 force) {
  vec3 row = vec3(0.);
  if (blend < 1.) row = meadowPatch(cell, offset, force);
  if (blend > 0.) row = mix(row, meadowPatch(cell+vec2(1.,0.), offset-vec2(1.,0.), force), blend);
  return row;
}

vec3 meadowGround(vec2 world, vec2 force) {
  vec2 grid = (world.x*uDetailBasis.xy + world.y*uDetailBasis.zw)/vec2(.32,.28);
  grid += .06*sin(grid.yx*1.7 + .75*sin(grid*1.3));
  vec2 cell = floor(grid), f = fract(grid);
  vec2 weight = smoothstep(.32,.68,f);
  float light = .95+.10*sin(5.7*world.x-3.8*world.y)+.07*cos(4.3*world.x+2.9*world.y);
  vec3 ground = vec3(0.);
  if (weight.y < 1.) ground = meadowRow(cell, f, weight.x, force);
  if (weight.y > 0.) ground = mix(ground, meadowRow(cell+vec2(0.,1.), f-vec2(0.,1.), weight.x, force), weight.y);
  return light * ground;
}
`;
