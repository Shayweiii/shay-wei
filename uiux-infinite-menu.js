/* Component notice: assets/vendor/menu-notice.txt */
(function () {
'use strict';

const vec2 = {
  create: () => new Float32Array(2),
  fromValues: (x, y) => new Float32Array([x, y]),
  clone: a => new Float32Array(a),
  set: (out, x, y) => (out[0] = x, out[1] = y, out),
  copy: (out, a) => (out[0] = a[0], out[1] = a[1], out),
  add: (out, a, b) => (out[0] = a[0] + b[0], out[1] = a[1] + b[1], out),
  sub: (out, a, b) => (out[0] = a[0] - b[0], out[1] = a[1] - b[1], out),
  scale: (out, a, n) => (out[0] = a[0] * n, out[1] = a[1] * n, out),
  sqrLen: a => a[0] * a[0] + a[1] * a[1],
};

const vec3 = {
  create: () => new Float32Array(3),
  fromValues: (x, y, z) => new Float32Array([x, y, z]),
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  squaredDistance: (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2,
  normalize(out, a) { const n = Math.hypot(a[0], a[1], a[2]) || 1; out[0] = a[0] / n; out[1] = a[1] / n; out[2] = a[2] / n; return out; },
  scale: (out, a, n) => (out[0] = a[0] * n, out[1] = a[1] * n, out[2] = a[2] * n, out),
  negate: (out, a) => (out[0] = -a[0], out[1] = -a[1], out[2] = -a[2], out),
  cross(out, a, b) { const ax = a[0], ay = a[1], az = a[2], bx = b[0], by = b[1], bz = b[2]; out[0] = ay * bz - az * by; out[1] = az * bx - ax * bz; out[2] = ax * by - ay * bx; return out; },
  transformQuat(out, a, q) { const x = a[0], y = a[1], z = a[2], qx = q[0], qy = q[1], qz = q[2], qw = q[3]; const ix = qw * x + qy * z - qz * y, iy = qw * y + qz * x - qx * z, iz = qw * z + qx * y - qy * x, iw = -qx * x - qy * y - qz * z; out[0] = ix * qw + iw * -qx + iy * -qz - iz * -qy; out[1] = iy * qw + iw * -qy + iz * -qx - ix * -qz; out[2] = iz * qw + iw * -qz + ix * -qy - iy * -qx; return out; },
  transformMat4(out, a, m) {
    const x = a[0], y = a[1], z = a[2];
    const w = m[3] * x + m[7] * y + m[11] * z + m[15] || 1;
    out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
    out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
    out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
    return out;
  },
};

const quat = {
  create: () => new Float32Array([0, 0, 0, 1]),
  normalize(out, a) { const n = Math.hypot(a[0], a[1], a[2], a[3]) || 1; for (let i = 0; i < 4; i += 1) out[i] = a[i] / n; return out; },
  setAxisAngle(out, axis, rad) { const half = rad * 0.5, s = Math.sin(half); out[0] = s * axis[0]; out[1] = s * axis[1]; out[2] = s * axis[2]; out[3] = Math.cos(half); return out; },
  conjugate: (out, a) => (out[0] = -a[0], out[1] = -a[1], out[2] = -a[2], out[3] = a[3], out),
  multiply(out, a, b) { const ax = a[0], ay = a[1], az = a[2], aw = a[3], bx = b[0], by = b[1], bz = b[2], bw = b[3]; out[0] = ax * bw + aw * bx + ay * bz - az * by; out[1] = ay * bw + aw * by + az * bx - ax * bz; out[2] = az * bw + aw * bz + ax * by - ay * bx; out[3] = aw * bw - ax * bx - ay * by - az * bz; return out; },
  slerp(out, a, b, t) { let bx = b[0], by = b[1], bz = b[2], bw = b[3], cos = a[0] * bx + a[1] * by + a[2] * bz + a[3] * bw; if (cos < 0) { cos = -cos; bx = -bx; by = -by; bz = -bz; bw = -bw; } let s0 = 1 - t, s1 = t; if (1 - cos > 1e-6) { const omega = Math.acos(cos), sin = Math.sin(omega); s0 = Math.sin((1 - t) * omega) / sin; s1 = Math.sin(t * omega) / sin; } out[0] = s0 * a[0] + s1 * bx; out[1] = s0 * a[1] + s1 * by; out[2] = s0 * a[2] + s1 * bz; out[3] = s0 * a[3] + s1 * bw; return out; },
};

const mat4 = {
  create: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  copy: (out, a) => (out.set(a), out),
  multiply(out, a, b) {
    const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    const a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    const a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    let b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[4]; b1 = b[5]; b2 = b[6]; b3 = b[7];
    out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[8]; b1 = b[9]; b2 = b[10]; b3 = b[11];
    out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[12]; b1 = b[13]; b2 = b[14]; b3 = b[15];
    out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    return out;
  },
  targetTo(out, eye, target, up) {
    let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    let length = Math.hypot(zx, zy, zz) || 1;
    zx /= length; zy /= length; zz /= length;
    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    length = Math.hypot(xx, xy, xz);
    if (!length) { xx = 1; xy = 0; xz = 0; }
    else { xx /= length; xy /= length; xz /= length; }
    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;
    out.set([xx, xy, xz, 0, yx, yy, yz, 0, zx, zy, zz, 0, eye[0], eye[1], eye[2], 1]);
    return out;
  },
  invert(out, a) {
    const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    const a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    const a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    const b00 = a00 * a11 - a01 * a10;
    const b01 = a00 * a12 - a02 * a10;
    const b02 = a00 * a13 - a03 * a10;
    const b03 = a01 * a12 - a02 * a11;
    const b04 = a01 * a13 - a03 * a11;
    const b05 = a02 * a13 - a03 * a12;
    const b06 = a20 * a31 - a21 * a30;
    const b07 = a20 * a32 - a22 * a30;
    const b08 = a20 * a33 - a23 * a30;
    const b09 = a21 * a32 - a22 * a31;
    const b10 = a21 * a33 - a23 * a31;
    const b11 = a22 * a33 - a23 * a32;
    const determinant = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!determinant) return null;
    const inverse = 1 / determinant;
    out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * inverse;
    out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * inverse;
    out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * inverse;
    out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * inverse;
    out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * inverse;
    out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * inverse;
    out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * inverse;
    out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * inverse;
    out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * inverse;
    out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * inverse;
    out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * inverse;
    out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * inverse;
    out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * inverse;
    out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * inverse;
    out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * inverse;
    out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * inverse;
    return out;
  },
  perspective(out, fovy, aspect, near, far) { const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far); out.fill(0); out[0] = f / aspect; out[5] = f; out[10] = (far + near) * nf; out[11] = -1; out[14] = 2 * far * near * nf; return out; },
};


const discVertShaderSource = `#version 300 es

uniform mat4 uWorldMatrix;
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;
uniform vec3 uCameraPosition;
uniform vec4 uRotationAxisVelocity;

in vec3 aModelPosition;
in vec3 aModelNormal;
in vec2 aModelUvs;
in mat4 aInstanceMatrix;

out vec2 vUvs;
out float vAlpha;
out float vEdgeBlur;
flat out float vNeighborOpacity;
flat out int vInstanceId;

#define PI 3.141593

void main() {
    vec4 worldPosition = uWorldMatrix * aInstanceMatrix * vec4(aModelPosition, 1.);

    vec3 centerPos = (uWorldMatrix * aInstanceMatrix * vec4(0., 0., 0., 1.)).xyz;
    float radius = length(centerPos.xyz);

    if (gl_VertexID > 0) {
        vec3 rotationAxis = uRotationAxisVelocity.xyz;
        float rotationVelocity = min(.15, uRotationAxisVelocity.w * 15.);
        vec3 stretchDir = normalize(cross(centerPos, rotationAxis));
        vec3 relativeVertexPos = normalize(worldPosition.xyz - centerPos);
        float strength = dot(stretchDir, relativeVertexPos);
        float invAbsStrength = min(0., abs(strength) - 1.);
        strength = rotationVelocity * sign(strength) * abs(invAbsStrength * invAbsStrength * invAbsStrength + 1.);
        worldPosition.xyz += stretchDir * strength;
    }

    worldPosition.xyz = radius * normalize(worldPosition.xyz);

    gl_Position = uProjectionMatrix * uViewMatrix * worldPosition;

    vec4 centerClip = uProjectionMatrix * uViewMatrix * vec4(centerPos, 1.);
    vec2 centerNdc = centerClip.xy / max(.0001, centerClip.w);
    vEdgeBlur = smoothstep(.36, .98, length(centerNdc));
    vAlpha = 1. - .55 * smoothstep(.5, 1.15, length(centerNdc));
    float facing = dot(normalize(centerPos), normalize(uCameraPosition - centerPos));
    vAlpha *= smoothstep(0., .38, facing);
    vNeighborOpacity = .60 * vEdgeBlur * smoothstep(0., .35, facing);
    vUvs = aModelUvs;
    vInstanceId = gl_InstanceID;
}
`;

const discFragShaderSource = itemCount => `#version 300 es
precision highp float;

uniform sampler2D uTex;
uniform int uAtlasSize;
uniform bool uFullContrastItems[${itemCount}];
uniform vec2 uViewportSize;

out vec4 outColor;

in vec2 vUvs;
in float vAlpha;
in float vEdgeBlur;
flat in float vNeighborOpacity;
flat in int vInstanceId;

// The gallery's elliptical fade. Applying it per disc lets the centered
// precomposed artwork retain its original blacks while its neighbors recede.
float galleryOpacity(vec2 pixel) {
    float t = length((pixel / uViewportSize - .5) / vec2(.7, .5));
    if (t <= .38) return 1.;
    if (t <= .52) return mix(1., .98, (t - .38) / .14);
    if (t <= .67) return mix(.98, .75, (t - .52) / .15);
    if (t <= .82) return mix(.75, .30, (t - .67) / .15);
    if (t <= .93) return mix(.30, .06, (t - .82) / .11);
    return .06 * clamp((1. - t) / .07, 0., 1.);
}

void main() {
    int itemIndex = vInstanceId;
    int cellsPerRow = uAtlasSize;
    int cellX = itemIndex % cellsPerRow;
    int cellY = itemIndex / cellsPerRow;
    vec2 cellSize = vec2(1.0) / vec2(float(cellsPerRow));
    vec2 cellOffset = vec2(float(cellX), float(cellY)) * cellSize;

    ivec2 texSize = textureSize(uTex, 0);
    float imageAspect = float(texSize.x) / float(texSize.y);
    float containerAspect = 1.0;
    
    float scale = max(imageAspect / containerAspect, 
                     containerAspect / imageAspect);
    
    vec2 st = vec2(vUvs.x, 1.0 - vUvs.y);
    st = (st - 0.5) * scale + 0.5;
    
    st = clamp(st, 0.0, 1.0);
    
    st = st * cellSize + cellOffset;
    
    float contentBlur = vEdgeBlur * vEdgeBlur;
    if (contentBlur < .01) {
        outColor = texture(uTex, st);
    } else {
        float radius = cellSize.x * .006 * contentBlur;
        vec2 cellInset = vec2(cellSize.x * .004);
        vec2 cellMin = cellOffset + cellInset;
        vec2 cellMax = cellOffset + cellSize - cellInset;
        vec4 color = texture(uTex, st) * .4;
        color += texture(uTex, clamp(st + vec2(radius, 0.), cellMin, cellMax)) * .15;
        color += texture(uTex, clamp(st - vec2(radius, 0.), cellMin, cellMax)) * .15;
        color += texture(uTex, clamp(st + vec2(0., radius), cellMin, cellMax)) * .15;
        color += texture(uTex, clamp(st - vec2(0., radius), cellMin, cellMax)) * .15;
        outColor = color;
    }
    float radialDistance = length(vUvs - vec2(.5)) * 2.;
    float featherWidth = mix(.004, .32, contentBlur);
    float silhouetteMask = 1. - smoothstep(1. - featherWidth, 1., radialDistance);
    float fade = galleryOpacity(gl_FragCoord.xy);
    if (uFullContrastItems[itemIndex]) fade = mix(1., fade, vEdgeBlur);
    vec2 uv = gl_FragCoord.xy / uViewportSize;
    vec2 margin = min(uv, 1. - uv);
    float viewportFeather = smoothstep(0., .035, min(margin.x, margin.y));
    float opacity = max(vAlpha * fade, vNeighborOpacity * viewportFeather);
    outColor.a *= silhouetteMask * opacity;
    outColor.rgb *= outColor.a;
}
`;

class Face {
  constructor(a, b, c) {
    this.a = a;
    this.b = b;
    this.c = c;
  }
}

class Vertex {
  constructor(x, y, z) {
    this.position = vec3.fromValues(x, y, z);
    this.normal = vec3.create();
    this.uv = vec2.create();
  }
}

class Geometry {
  constructor() {
    this.vertices = [];
    this.faces = [];
  }

  addVertex(...args) {
    for (let i = 0; i < args.length; i += 3) {
      this.vertices.push(new Vertex(args[i], args[i + 1], args[i + 2]));
    }
    return this;
  }

  addFace(...args) {
    for (let i = 0; i < args.length; i += 3) {
      this.faces.push(new Face(args[i], args[i + 1], args[i + 2]));
    }
    return this;
  }

  get lastVertex() {
    return this.vertices[this.vertices.length - 1];
  }

  get data() {
    return {
      vertices: this.vertexData,
      indices: this.indexData,
      normals: this.normalData,
      uvs: this.uvData
    };
  }

  get vertexData() {
    return new Float32Array(this.vertices.flatMap(v => Array.from(v.position)));
  }

  get normalData() {
    return new Float32Array(this.vertices.flatMap(v => Array.from(v.normal)));
  }

  get uvData() {
    return new Float32Array(this.vertices.flatMap(v => Array.from(v.uv)));
  }

  get indexData() {
    return new Uint16Array(this.faces.flatMap(f => [f.a, f.b, f.c]));
  }
}

class DiscGeometry extends Geometry {
  constructor(steps = 4, radius = 1) {
    super();
    steps = Math.max(4, steps);

    const alpha = (2 * Math.PI) / steps;

    this.addVertex(0, 0, 0);
    this.lastVertex.uv[0] = 0.5;
    this.lastVertex.uv[1] = 0.5;

    for (let i = 0; i < steps; ++i) {
      const x = Math.cos(alpha * i);
      const y = Math.sin(alpha * i);
      this.addVertex(radius * x, radius * y, 0);
      this.lastVertex.uv[0] = x * 0.5 + 0.5;
      this.lastVertex.uv[1] = y * 0.5 + 0.5;

      if (i > 0) {
        this.addFace(0, i, i + 1);
      }
    }
    this.addFace(0, steps, 1);
  }
}

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  const success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);

  if (success) {
    return shader;
  }

  console.error(gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
  return null;
}

function createProgram(gl, shaderSources, transformFeedbackVaryings, attribLocations) {
  const program = gl.createProgram();

  [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].forEach((type, ndx) => {
    const shader = createShader(gl, type, shaderSources[ndx]);
    if (shader) gl.attachShader(program, shader);
  });

  if (transformFeedbackVaryings) {
    gl.transformFeedbackVaryings(program, transformFeedbackVaryings, gl.SEPARATE_ATTRIBS);
  }

  if (attribLocations) {
    for (const attrib in attribLocations) {
      gl.bindAttribLocation(program, attribLocations[attrib], attrib);
    }
  }

  gl.linkProgram(program);
  const success = gl.getProgramParameter(program, gl.LINK_STATUS);

  if (success) {
    return program;
  }

  console.error(gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
  return null;
}

function makeVertexArray(gl, bufLocNumElmPairs, indices) {
  const va = gl.createVertexArray();
  gl.bindVertexArray(va);

  for (const [buffer, loc, numElem] of bufLocNumElmPairs) {
    if (loc === -1) continue;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, numElem, gl.FLOAT, false, 0, 0);
  }

  if (indices) {
    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
  }

  gl.bindVertexArray(null);
  return va;
}

function resizeCanvasToDisplaySize(canvas) {
  const dpr = Math.min(canvas.clientWidth < 760 ? 1.25 : 1.5, window.devicePixelRatio || 1);
  const displayWidth = Math.round(canvas.clientWidth * dpr);
  const displayHeight = Math.round(canvas.clientHeight * dpr);
  const needResize = canvas.width !== displayWidth || canvas.height !== displayHeight;
  if (needResize) {
    canvas.width = displayWidth;
    canvas.height = displayHeight;
  }
  return needResize;
}

function makeBuffer(gl, sizeOrData, usage) {
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, sizeOrData, usage);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);
  return buf;
}

function createAndSetupTexture(gl, minFilter, magFilter, wrapS, wrapT) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrapT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, minFilter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, magFilter);
  return texture;
}

class ArcballControl {
  isPointerDown = false;
  orientation = quat.create();
  pointerRotation = quat.create();
  rotationVelocity = 0;
  rotationAxis = vec3.fromValues(1, 0, 0);
  snapDirection = vec3.fromValues(0, 0, -1);
  snapTargetDirection;
  snapError = Number.POSITIVE_INFINITY;
  EPSILON = 0.1;
  IDENTITY_QUAT = quat.create();

  constructor(canvas, updateCallback, wake) {
    this.canvas = canvas;
    this.events = new AbortController();
    const { signal } = this.events;
    this.updateCallback = updateCallback || (() => null);

    this.pointerPos = vec2.create();
    this.previousPointerPos = vec2.create();
    this._rotationVelocity = 0;
    this._combinedQuat = quat.create();

    let pointerId = null;
    const releasePointer = e => {
      if (e?.pointerId != null && e.pointerId !== pointerId) return;
      pointerId = null;
      this.isPointerDown = false;
      if (e?.pointerId != null && this.canvas.hasPointerCapture?.(e.pointerId)) {
        try {
          this.canvas.releasePointerCapture(e.pointerId);
        } catch {}
      }
    };

    canvas.addEventListener('pointerdown', e => {
      if (pointerId !== null) return;
      pointerId = e.pointerId;
      vec2.set(this.pointerPos, e.clientX, e.clientY);
      vec2.copy(this.previousPointerPos, this.pointerPos);
      // Wait for horizontal intent before a touch starts rotating and zooming the gallery.
      this.isPointerDown = e.pointerType !== 'touch';
      if (this.isPointerDown) wake();
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {}
    }, { signal });
    canvas.addEventListener('pointerup', releasePointer, { signal });
    canvas.addEventListener('pointercancel', releasePointer, { signal });
    canvas.addEventListener('lostpointercapture', releasePointer, { signal });
    canvas.addEventListener('pointerleave', releasePointer, { signal });
    window.addEventListener('pointerup', releasePointer, { capture: true, signal });
    window.addEventListener('pointercancel', releasePointer, { capture: true, signal });
    window.addEventListener('blur', releasePointer, { signal });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) releasePointer();
    }, { signal });
    canvas.addEventListener('pointermove', e => {
      if (e.pointerId !== pointerId) return;
      if (!this.isPointerDown) {
        const dx = Math.abs(e.clientX - this.previousPointerPos[0]);
        const dy = Math.abs(e.clientY - this.previousPointerPos[1]);
        if (Math.max(dx, dy) < 8) return;
        if (dy >= dx) return releasePointer(e);
        this.isPointerDown = true;
        wake();
      }
      vec2.set(this.pointerPos, e.clientX, e.clientY);
    }, { signal });

  }

  destroy() {
    this.isPointerDown = false;
    this.events.abort();
  }

  update(deltaTime, targetFrameDuration = 16) {
    const timeScale = deltaTime / targetFrameDuration + 0.00001;
    let angleFactor = timeScale;
    let snapRotation = quat.create();

    if (this.isPointerDown) {
      const INTENSITY = 0.3 * timeScale;
      const ANGLE_AMPLIFICATION = 11 / timeScale;

      const midPointerPos = vec2.sub(vec2.create(), this.pointerPos, this.previousPointerPos);
      vec2.scale(midPointerPos, midPointerPos, INTENSITY);

      if (vec2.sqrLen(midPointerPos) > this.EPSILON) {
        vec2.add(midPointerPos, this.previousPointerPos, midPointerPos);

        const p = this.#project(midPointerPos);
        const q = this.#project(this.previousPointerPos);
        const a = vec3.normalize(vec3.create(), p);
        const b = vec3.normalize(vec3.create(), q);

        vec2.copy(this.previousPointerPos, midPointerPos);

        angleFactor *= ANGLE_AMPLIFICATION;

        this.quatFromVectors(a, b, this.pointerRotation, angleFactor, .18 * timeScale);
      } else {
        quat.slerp(this.pointerRotation, this.pointerRotation, this.IDENTITY_QUAT, INTENSITY);
      }
    } else {
      const INTENSITY = 0.1 * timeScale;
      quat.slerp(this.pointerRotation, this.pointerRotation, this.IDENTITY_QUAT, INTENSITY);

      if (this.snapTargetDirection) {
        const SNAPPING_INTENSITY = 0.2;
        const a = this.snapTargetDirection;
        const b = this.snapDirection;
        const sqrDist = vec3.squaredDistance(a, b);
        this.snapError = sqrDist;
        const distanceFactor = Math.max(0.1, 1 - sqrDist);
        angleFactor *= SNAPPING_INTENSITY * distanceFactor;
        this.quatFromVectors(a, b, snapRotation, angleFactor);
      } else this.snapError = Number.POSITIVE_INFINITY;
    }

    const combinedQuat = quat.multiply(quat.create(), snapRotation, this.pointerRotation);
    this.orientation = quat.multiply(quat.create(), combinedQuat, this.orientation);
    quat.normalize(this.orientation, this.orientation);

    // Preserve the 60 Hz response without overshooting the new axis on slow frames.
    const RA_INTENSITY = 1 - Math.pow(0.2, timeScale);
    quat.slerp(this._combinedQuat, this._combinedQuat, combinedQuat, RA_INTENSITY);
    quat.normalize(this._combinedQuat, this._combinedQuat);

    const rad = Math.acos(this._combinedQuat[3]) * 2.0;
    const s = Math.sin(rad / 2.0);
    let rv = 0;
    if (s > 0.000001) {
      rv = rad / (2 * Math.PI);
      this.rotationAxis[0] = this._combinedQuat[0] / s;
      this.rotationAxis[1] = this._combinedQuat[1] / s;
      this.rotationAxis[2] = this._combinedQuat[2] / s;
    }

    const RV_INTENSITY = 1 - Math.pow(0.5, timeScale);
    this._rotationVelocity += (rv - this._rotationVelocity) * RV_INTENSITY;
    this.rotationVelocity = this._rotationVelocity / (timeScale * 3);

    this.updateCallback(deltaTime);
  }

  quatFromVectors(a, b, out, angleFactor = 1, limit = Infinity) {
    const axis = vec3.cross(vec3.create(), a, b);
    vec3.normalize(axis, axis);
    const d = Math.max(-1, Math.min(1, vec3.dot(a, b)));
    const angle = Math.min(limit, Math.acos(d) * angleFactor);
    quat.setAxisAngle(out, axis, angle);
    return { q: out, axis, angle };
  }

  #project(pos) {
    const r = 2;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const s = Math.max(w, h) - 1;

    const x = (2 * pos[0] - w - 1) / s;
    const y = (2 * pos[1] - h - 1) / s;
    let z = 0;
    const xySq = x * x + y * y;
    const rSq = r * r;

    if (xySq <= rSq / 2.0) {
      z = Math.sqrt(rSq - xySq);
    } else {
      z = rSq / Math.sqrt(xySq);
    }
    return vec3.fromValues(-x, y, z);
  }
}

class InfiniteGridMenu {
  TARGET_FRAME_DURATION = 1000 / 60;
  SPHERE_RADIUS = 2;

  #time = 0;
  #rotatedPosition = vec3.create();
  #origin = vec3.create();

  camera = {
    matrix: mat4.create(),
    near: 0.1,
    far: 40,
    fov: Math.PI / 4,
    aspect: 1,
    position: vec3.fromValues(0, 0, 3),
    up: vec3.fromValues(0, 1, 0),
    matrices: {
      view: mat4.create(),
      projection: mat4.create(),
      inversProjection: mat4.create()
    }
  };

  keyboardTargetVertex = null;
  smoothRotationVelocity = 0;
  scaleFactor = 1.0;
  movementActive = false;

  constructor(canvas, items, onActiveItemChange, onMovementChange, onInit = null, orientation, initialIndex = 0) {
    this.canvas = canvas;
    this.items = items || [];
    this.onActiveItemChange = onActiveItemChange || (() => {});
    this.onMovementChange = onMovementChange || (() => {});
    this.#init(onInit, orientation, initialIndex);
  }

  resize() {
    // A rotation can cross the cover breakpoint without remounting the gallery.
    const scale = matchMedia('(max-width: 760px)').matches ? 1.16 : 1;
    if (scale !== this.scaleFactor) {
      this.camera.position[2] += 3 * (scale - this.scaleFactor);
      this.scaleFactor = scale;
      this.#updateCameraMatrix();
    }
    this.viewportSize = vec2.set(this.viewportSize || vec2.create(), this.canvas.clientWidth, this.canvas.clientHeight);

    const gl = this.gl;
    const needsResize = resizeCanvasToDisplaySize(gl.canvas);
    if (needsResize) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    }
    gl.useProgram(this.discProgram);
    gl.uniform2f(this.discLocations.uViewportSize, gl.drawingBufferWidth, gl.drawingBufferHeight);

    this.#updateProjectionMatrix(gl);
    // Resizing clears the drawing buffer even when offscreen rendering is paused.
    if (this.renderCount && !this.destroyed && !gl.isContextLost()) this.#render();
  }

  run(time = 0) {
    this.frame = 0;
    if (this.destroyed || this.paused) {
      return;
    }
    const delta = Math.min(32, Math.max(0, time - this.#time));
    this.#time = time;
    this.#animate(delta);
    this.#render();
    this.renderCount = (this.renderCount || 0) + 1;
    // Finish both the rotation snap and the camera zoom before suspending drawing.
    const [x, y, z] = this.control.pointerRotation;
    const atRest = !this.control.isPointerDown && Math.hypot(x, y, z) < 1e-9 && this.control.snapError < 1e-6 &&
      this.smoothRotationVelocity < 1e-5 && Math.abs(this.camera.position[2] - 3 * this.scaleFactor) < 1e-5;
    this.onRender?.(this.renderCount, atRest);
    if (!atRest) this.frame = requestAnimationFrame(t => this.run(t));
  }

  #init(onInit, orientation, initialIndex) {
    this.gl = this.canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    const gl = this.gl;
    if (!gl) {
      throw new Error('No WebGL 2 context!');
    }

    this.viewportSize = vec2.fromValues(this.canvas.clientWidth, this.canvas.clientHeight);

    this.discProgram = createProgram(gl, [discVertShaderSource, discFragShaderSource(this.items.length)], null, {
      aModelPosition: 0,
      aModelNormal: 1,
      aModelUvs: 2,
      aInstanceMatrix: 3
    });

    this.discLocations = {
      aModelPosition: gl.getAttribLocation(this.discProgram, 'aModelPosition'),
      aModelUvs: gl.getAttribLocation(this.discProgram, 'aModelUvs'),
      aInstanceMatrix: gl.getAttribLocation(this.discProgram, 'aInstanceMatrix'),
      uWorldMatrix: gl.getUniformLocation(this.discProgram, 'uWorldMatrix'),
      uViewMatrix: gl.getUniformLocation(this.discProgram, 'uViewMatrix'),
      uProjectionMatrix: gl.getUniformLocation(this.discProgram, 'uProjectionMatrix'),
      uCameraPosition: gl.getUniformLocation(this.discProgram, 'uCameraPosition'),
      uRotationAxisVelocity: gl.getUniformLocation(this.discProgram, 'uRotationAxisVelocity'),
      uTex: gl.getUniformLocation(this.discProgram, 'uTex'),
      uViewportSize: gl.getUniformLocation(this.discProgram, 'uViewportSize'),
      uAtlasSize: gl.getUniformLocation(this.discProgram, 'uAtlasSize')
    };
    gl.useProgram(this.discProgram);
    gl.uniform1iv(gl.getUniformLocation(this.discProgram, 'uFullContrastItems[0]'), this.items.map(item => Number(item.precomposed)));

    this.discGeo = new DiscGeometry(56, 1);
    this.discBuffers = this.discGeo.data;
    this.discVAO = makeVertexArray(
      gl,
      [
        [makeBuffer(gl, this.discBuffers.vertices, gl.STATIC_DRAW), this.discLocations.aModelPosition, 3],
        [makeBuffer(gl, this.discBuffers.uvs, gl.STATIC_DRAW), this.discLocations.aModelUvs, 2]
      ],
      this.discBuffers.indices
    );

    // One permanent anchor per cover. A tetrahedron makes all four stops equidistant.
    this.DISC_INSTANCE_COUNT = this.items.length;
    this.instancePositions = this.items.map((_, i) => {
      const four = this.items.length === 4;
      if (four && i === 3) return vec3.fromValues(0, 0, -1);
      const angle = 2 * Math.PI * i / (four ? 3 : this.items.length);
      if (!four) return vec3.fromValues(-Math.sin(angle), 0, -Math.cos(angle));
      const r = Math.sqrt(8) / 3;
      return vec3.fromValues(-r * Math.cos(angle + Math.PI / 6), r * Math.sin(angle + Math.PI / 6), 1 / 3);
    });
    this.#initDiscInstances(this.DISC_INSTANCE_COUNT);

    this.worldMatrix = mat4.create();
    this.#initTexture();

    this.control = new ArcballControl(this.canvas, deltaTime => this.#onControlUpdate(deltaTime), () => {
      this.keyboardTargetVertex = null;
      this.#wake();
    });
    if (orientation) this.control.orientation.set(orientation);
    this.#alignNearestVertex(orientation ? undefined : initialIndex);

    this.#updateCameraMatrix();
    this.#updateProjectionMatrix(gl);
    this.resize();

    if (onInit) onInit(this);
  }

  #initTexture() {
    const gl = this.gl;
    this.tex = createAndSetupTexture(gl, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, gl.CLAMP_TO_EDGE, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    this.atlasSize = Math.ceil(Math.sqrt(this.items.length));
    // shortcut: fixed portfolio covers; rerun work/build-uiux-atlas.cjs when covers or crops change.
    const atlasUrl = 'assets/uiux/menu-atlas.webp?v=20261125-orbit-soft';
    const loadAtlas = async () => {
      if (window.createImageBitmap && location.protocol !== 'file:') {
        const response = await fetch(atlasUrl);
        if (!response.ok) throw new Error('UI/UX atlas unavailable');
        // Decode the WebP before upload so WebGL does not decode it on the scrolling thread.
        const blob = await response.blob();
        try {
          return await createImageBitmap(blob, { premultiplyAlpha: 'none' });
        } catch {
          // Some browsers only support a subset of formats in their bitmap decoder.
        }
      }
      const image = new Image();
      image.src = atlasUrl;
      await image.decode();
      return image;
    };
    loadAtlas().then(image => {
      try {
        if (this.destroyed || gl.isContextLost()) return;
        if (image.width !== this.atlasSize * 1024 || image.height !== image.width) throw new Error('UI/UX atlas does not match the gallery');
        gl.bindTexture(gl.TEXTURE_2D, this.tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      } finally {
        image.close?.();
      }
      gl.generateMipmap(gl.TEXTURE_2D);
      this.textureLoadedItemCount = this.items.length;
      this.textureFailedItemIndices = [];
      this.textureReady = true;
      this.#render();
      this.onTextureReady?.();
    }).catch(error => {
      if (!this.destroyed && !gl.isContextLost()) this.onTextureError?.(error);
    });
  }

  #initDiscInstances(count) {
    const gl = this.gl;
    this.discInstances = {
      matricesArray: new Float32Array(count * 16),
      matrices: [],
      buffer: gl.createBuffer()
    };
    for (let i = 0; i < count; ++i) {
      const instanceMatrixArray = new Float32Array(this.discInstances.matricesArray.buffer, i * 16 * 4, 16);
      instanceMatrixArray.set(mat4.create());
      this.discInstances.matrices.push(instanceMatrixArray);
    }
    gl.bindVertexArray(this.discVAO);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.discInstances.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, this.discInstances.matricesArray.byteLength, gl.DYNAMIC_DRAW);
    const mat4AttribSlotCount = 4;
    const bytesPerMatrix = 16 * 4;
    for (let j = 0; j < mat4AttribSlotCount; ++j) {
      const loc = this.discLocations.aInstanceMatrix + j;
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, bytesPerMatrix, j * 4 * 4);
      gl.vertexAttribDivisor(loc, 1);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    gl.bindVertexArray(null);
  }

  #animate(deltaTime) {
    const gl = this.gl;
    this.control.update(deltaTime, this.TARGET_FRAME_DURATION);

    this.instancePositions.forEach((anchor, index) => {
      const p = vec3.transformQuat(this.#rotatedPosition, anchor, this.control.orientation);
      // Compress polar angles stereographically to keep the old spacing at the lens.
      const front = Math.min(1, Math.max(-1, -p[2]));
      const k = .24 + .075 * front;
      const back = (1 - front) * k * k;
      const factor = this.SPHERE_RADIUS / (1 + front + back);
      p[0] *= 2 * k * factor;
      p[1] *= 2 * k * factor;
      p[2] = (back - 1 - front) * factor;
      const scale = 0.25 * (0.4 + 0.6 * Math.abs(p[2]) / this.SPHERE_RADIUS);
      const matrix = this.discInstances.matrices[index];
      mat4.targetTo(matrix, this.#origin, p, this.camera.up);
      // Scale the facing axes in place, then offset the center along local Z.
      for (let i = 0; i < 12; i++) matrix[i] *= scale;
      matrix[12] = -p[0] - this.SPHERE_RADIUS * matrix[8];
      matrix[13] = -p[1] - this.SPHERE_RADIUS * matrix[9];
      matrix[14] = -p[2] - this.SPHERE_RADIUS * matrix[10];
    });

    gl.bindBuffer(gl.ARRAY_BUFFER, this.discInstances.buffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.discInstances.matricesArray);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);

    this.centeredInstanceIndex = this.#findRenderedCenterIndex();

    this.smoothRotationVelocity = this.control.rotationVelocity;
  }

  #findRenderedCenterIndex() {
    let centeredIndex = 0;
    let centeredScore = Number.POSITIVE_INFINITY;
    let centeredDepth = Number.POSITIVE_INFINITY;
    const origin = [0, 0, 0];
    const worldSpace = vec3.create();
    const cameraSpace = vec3.create();
    const projected = vec3.create();

    this.discInstances.matrices.forEach((matrix, index) => {
      vec3.transformMat4(worldSpace, origin, matrix);
      if (worldSpace[2] <= 0) return;
      vec3.transformMat4(cameraSpace, worldSpace, this.camera.matrices.view);
      if (cameraSpace[2] >= 0) return;
      vec3.transformMat4(projected, cameraSpace, this.camera.matrices.projection);
      const score = projected[0] * projected[0] + projected[1] * projected[1];
      if (score < centeredScore - 0.000001 || (Math.abs(score - centeredScore) <= 0.000001 && projected[2] < centeredDepth)) {
        centeredIndex = index;
        centeredScore = score;
        centeredDepth = projected[2];
      }
    });

    return centeredIndex;
  }

  #render() {
    const gl = this.gl;
    gl.useProgram(this.discProgram);

    gl.enable(gl.CULL_FACE);
    gl.enable(gl.DEPTH_TEST);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.uniformMatrix4fv(this.discLocations.uWorldMatrix, false, this.worldMatrix);
    gl.uniformMatrix4fv(this.discLocations.uViewMatrix, false, this.camera.matrices.view);
    gl.uniformMatrix4fv(this.discLocations.uProjectionMatrix, false, this.camera.matrices.projection);
    gl.uniform3f(
      this.discLocations.uCameraPosition,
      this.camera.position[0],
      this.camera.position[1],
      this.camera.position[2]
    );
    gl.uniform4f(
      this.discLocations.uRotationAxisVelocity,
      this.control.rotationAxis[0],
      this.control.rotationAxis[1],
      this.control.rotationAxis[2],
      this.smoothRotationVelocity * 1.1
    );

    gl.uniform1i(this.discLocations.uAtlasSize, this.atlasSize);

    gl.uniform1i(this.discLocations.uTex, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);

    gl.bindVertexArray(this.discVAO);
    gl.drawElementsInstanced(
      gl.TRIANGLES,
      this.discBuffers.indices.length,
      gl.UNSIGNED_SHORT,
      0,
      this.DISC_INSTANCE_COUNT
    );
  }

  #updateCameraMatrix() {
    mat4.targetTo(this.camera.matrix, this.camera.position, [0, 0, 0], this.camera.up);
    mat4.invert(this.camera.matrices.view, this.camera.matrix);
  }

  #alignNearestVertex(initialIndex) {
    const nearestVertexIndex = initialIndex ?? this.#findNearestVertexIndex();
    const currentDirection = vec3.normalize(vec3.create(), this.#getVertexWorldPosition(nearestVertexIndex));
    const correction = quat.create();
    this.control.quatFromVectors(currentDirection, this.control.snapDirection, correction, 1);
    this.control.orientation = quat.multiply(quat.create(), correction, this.control.orientation);
    quat.normalize(this.control.orientation, this.control.orientation);
    this.control.snapTargetDirection = vec3.fromValues(
      this.control.snapDirection[0],
      this.control.snapDirection[1],
      this.control.snapDirection[2]
    );
    this.control.snapError = 0;
  }

  #updateProjectionMatrix(gl) {
    this.camera.aspect = gl.canvas.clientWidth / gl.canvas.clientHeight;
    const height = this.SPHERE_RADIUS * 0.35;
    const distance = this.camera.position[2];
    if (this.camera.aspect > 1) {
      this.camera.fov = 2 * Math.atan(height / distance);
    } else {
      this.camera.fov = 2 * Math.atan(height / this.camera.aspect / distance);
    }
    mat4.perspective(
      this.camera.matrices.projection,
      this.camera.fov,
      this.camera.aspect,
      this.camera.near,
      this.camera.far
    );
    mat4.invert(this.camera.matrices.inversProjection, this.camera.matrices.projection);
  }

  #onControlUpdate(deltaTime) {
    const timeScale = deltaTime / this.TARGET_FRAME_DURATION + 0.0001;
    let damping = 5 / timeScale;
    let cameraTargetZ = 3 * this.scaleFactor;

    const snapPending = Number.isFinite(this.control.snapError) && this.control.snapError > 0.001;
    const isMoving = this.control.isPointerDown || Math.abs(this.smoothRotationVelocity) > 0.01 || snapPending;

    if (isMoving !== this.movementActive) {
      this.movementActive = isMoving;
      this.onMovementChange(isMoving);
    }

    if (!this.control.isPointerDown) {
      const nearestVertexIndex = this.#findNearestVertexIndex();
      this.onActiveItemChange(nearestVertexIndex);
      if (nearestVertexIndex === this.keyboardTargetVertex) this.keyboardTargetVertex = null;
      const snapVertex = this.keyboardTargetVertex ?? nearestVertexIndex;
      const snapDirection = vec3.normalize(vec3.create(), this.#getVertexWorldPosition(snapVertex));
      this.control.snapTargetDirection = snapDirection;
    } else {
      cameraTargetZ += this.control.rotationVelocity * 80 + 2.5;
      damping = 7 / timeScale;
    }

    this.camera.position[2] += (cameraTargetZ - this.camera.position[2]) / damping;
    this.#updateCameraMatrix();
  }

  #findNearestVertexIndex() {
    const n = this.control.snapDirection;
    const inversOrientation = quat.conjugate(quat.create(), this.control.orientation);
    const nt = vec3.transformQuat(vec3.create(), n, inversOrientation);

    let maxD = -Infinity;
    let nearestVertexIndex;
    for (let i = 0; i < this.instancePositions.length; ++i) {
      const d = vec3.dot(nt, this.instancePositions[i]);
      if (d > maxD) {
        maxD = d;
        nearestVertexIndex = i;
      }
    }
    return nearestVertexIndex;
  }

  #getVertexWorldPosition(index) {
    const nearestVertexPos = this.instancePositions[index];
    return vec3.transformQuat(vec3.create(), nearestVertexPos, this.control.orientation);
  }

  nudge(direction) {
    if (this.destroyed) return;
    const current = this.keyboardTargetVertex ?? this.#findNearestVertexIndex();
    this.keyboardTargetVertex = (current + direction + this.items.length) % this.items.length;
    const target = vec3.normalize(vec3.create(), this.#getVertexWorldPosition(this.keyboardTargetVertex));
    this.control.snapTargetDirection = target;
    this.control.quatFromVectors(target, this.control.snapDirection, this.control.pointerRotation, 0.08);
    this.#wake();
  }

  #wake() {
    if (this.destroyed || this.paused || this.frame) return;
    this.#time = performance.now();
    this.frame = requestAnimationFrame(time => this.run(time));
  }

  setPaused(paused) {
    if (this.destroyed || this.paused === paused) return;
    this.paused = paused;
    if (paused) {
      if (this.frame) cancelAnimationFrame(this.frame);
      this.frame = 0;
      return;
    }
    this.#wake();
  }

  destroy() {
    this.destroyed = true;
    if (this.frame) cancelAnimationFrame(this.frame);
    this.control.destroy();
    const loseContext = this.gl?.getExtension('WEBGL_lose_context');
    loseContext?.loseContext();
  }
}



const pad = value => String(value).padStart(2, '0');

function setupUiuxInfiniteMenu(root, projects, viewState = {}) {
  const canvas = root.querySelector('[data-uiux-menu-canvas]');
  const title = root.querySelector('[data-uiux-menu-title]');
  const summary = root.querySelector('[data-uiux-menu-summary]');
  const year = root.querySelector('[data-uiux-menu-year]');
  const counter = root.querySelector('[data-uiux-menu-counter]');
  const action = root.querySelector('[data-uiux-menu-action]');
  const status = root.querySelector('[data-uiux-menu-status]');
  const cover = root.querySelector('[data-uiux-menu-cover]');
  if (!canvas || projects.length < 2) throw new Error('UI/UX menu needs a canvas and at least two projects');

  const items = projects.flatMap(project => project.images.map((image, imageIndex) => ({
    image: project.preview || image,
    imageIndex,
    projectId: project.id,
    browseNumber: project.browseNumber,
    link: project.href,
    title: project.title,
    description: project.summary,
    year: project.year,
    thumbnailTitle: project.thumbnail?.title || project.title,
    thumbnailSubtitle: project.thumbnail?.subtitle || "",
    thumbnailTextColor: project.thumbnail?.textColor || "#ffffff",
    thumbnailOverlay: project.thumbnail?.overlay || "rgba(0, 0, 0, 0.12)",
    thumbnailFocalY: project.thumbnail?.focalY,
    thumbnailFocalX: project.thumbnail?.focalX,
    thumbnailPhonesOnly: project.thumbnail?.phonesOnly || false,
    thumbnailScale: project.thumbnail?.scale || 1,
    precomposed: Boolean(project.thumbnail?.precomposed),
  })));
  let disposed = false;
  let activeIndex = Math.max(0, items.findIndex(item => item.projectId === root.dataset.uiuxActiveProject));
  let activeItem = items[activeIndex];
  let sketch;
  let resizeObserver;
  let intersectionObserver;

  const copyReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const copyAnimations = new Set();
  let copyVisible = false;
  const heading = root.closest('#uiux')?.querySelector('.subsection__label h3');
  const intro = root.closest('#uiux')?.querySelector('.subsection__label p');
  function prepareCopy(element, text) {
    element.setAttribute('aria-label', text);
    element.replaceChildren();
    text.split(/(\s+)/).forEach(word => {
      if (!word.trim()) { element.append(document.createTextNode(word)); return; }
      const span = document.createElement('span');
      span.className = 'uiux-copy-word';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = word;
      element.append(span);
    });
  }
  function animateCopy(element, isTitle = false, delay = 0) {
    if (!element || copyReducedMotion.matches || document.hidden || disposed) return;
    const words = [...element.querySelectorAll('.uiux-copy-word')];
    words.forEach((word, i) => {
      const animation = word.animate(isTitle ? [
        { opacity: 0, transform: 'translateY(.75em) rotate(3deg)', clipPath: 'inset(0 0 100% 0)' },
        { opacity: 1, transform: 'translateY(0) rotate(0)', clipPath: 'inset(-20% -10% -20% -10%)' }
      ] : [
        { opacity: 0, transform: 'translateY(.28em)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: isTitle ? 720 : 440, delay: delay + (isTitle ? i * 80 : Math.min(300, Math.floor(i / 4) * 35)), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      copyAnimations.add(animation);
      animation.finished.then(() => copyAnimations.delete(animation), () => copyAnimations.delete(animation));
    });
  }
  function playCaseCopy() {
    if (!copyVisible || !root.classList.contains('is-ready') || root.classList.contains('is-moving')) return;
    copyAnimations.forEach(animation => animation.cancel());
    copyAnimations.clear();
    animateCopy(title, true);
    animateCopy(summary, false, 140);
  }
  [heading, intro].filter(Boolean).forEach(el => prepareCopy(el, el.textContent));
  const copyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.target === title) {
        copyVisible = entry.isIntersecting;
        if (copyVisible) playCaseCopy();
      } else if (entry.isIntersecting) {
        animateCopy(entry.target, entry.target === heading);
        copyObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .25 });
  [heading, intro, title].filter(Boolean).forEach(el => copyObserver.observe(el));

  function setActive(item, index = items.indexOf(item)) {
    if (!item || (title.dataset.copyItem === String(index))) return;
    title.dataset.copyItem = String(index);
    activeItem = item;
    activeIndex = Math.max(0, index);
    prepareCopy(title, item.title);
    prepareCopy(summary, item.description);
    year.textContent = item.year;
    counter.textContent = `${pad(item.browseNumber)} / ${pad(projects.length)}`;
    action.href = item.link;
    action.setAttribute('aria-label', `View ${item.title} case study`);
    status.textContent = `${item.title}, case ${item.browseNumber} of ${projects.length}`;
    if (cover) cover.dataset.src = item.image;
    if (cover && (!root.classList.contains('is-ready') || root.classList.contains('uses-dom-cover')) &&
        cover.getAttribute('src') !== item.image) {
      cover.src = item.image;
    }
    root.dataset.uiuxActiveProject = item.projectId;
    root.dataset.uiuxActiveItem = String(activeIndex);
    root.style.setProperty("--turn", (item.browseNumber - 1) * 90 + "deg");
    if (root.classList.contains("is-ready")) playCaseCopy();
  }

  function setMoving(moving) {
    root.classList.toggle('is-moving', moving);
    action.setAttribute('aria-disabled', String(moving));
    if (!moving) playCaseCopy();
  }

  function setReady() {
    if (disposed) return;
    if (!sketch?.textureReady) return;
    root.classList.toggle('uses-dom-cover', window.location.protocol === 'file:');
    root.classList.add('is-ready');
    root.dataset.uiuxMenuState = 'ready';
    playCaseCopy();
  }

  setActive(activeItem, activeIndex);
  // Reveal the actual textured scene once, without a differently cropped placeholder.
  if (window.location.protocol === 'file:') root.classList.add('uses-dom-cover', 'is-ready');
  sketch = new InfiniteGridMenu(
    canvas,
    items,
    index => setActive(items[index], index),
    setMoving,
    instance => {
      const diagnosticState = {};
      const setDiagnostic = (name, value) => {
        if (diagnosticState[name] === value) return;
        diagnosticState[name] = value;
        root.dataset[name] = value;
      };
      instance.onRender = (count, atRest) => {
        root.onOrbitFrame?.(instance.control, atRest);
        if (!atRest && count % 12 !== 0) return;
        const snapError = Number.isFinite(instance.control.snapError) ? instance.control.snapError : Number.POSITIVE_INFINITY;
        const centeredItemIndex = instance.centeredInstanceIndex ?? 0;
        setDiagnostic("uiuxRenderCount", String(count));
        setDiagnostic("uiuxSnapError", Number.isFinite(snapError) ? snapError.toFixed(6) : "Infinity");
        setDiagnostic("uiuxCenterAligned", String(!instance.control.isPointerDown && snapError <= 0.001));
        setDiagnostic("uiuxCenteredItem", String(centeredItemIndex));
        setDiagnostic("uiuxCenteredProject", items[centeredItemIndex]?.projectId || "");
        setDiagnostic("uiuxVisualMatchesActive", String(centeredItemIndex === activeIndex));
      };
      instance.onTextureReady = () => {
        root.dataset.uiuxTextureLoadedCount = String(instance.textureLoadedItemCount || 0);
        root.dataset.uiuxTextureFailedItems = (instance.textureFailedItemIndices || []).join(',');
        setReady();
        updatePaused();
      };
      instance.onTextureError = error => {
        if (window.location.protocol === 'file:') return;
        root.classList.remove('is-ready', 'uses-dom-cover');
        root.dataset.uiuxMenuState = 'fallback';
        root.dataset.uiuxMenuError = error.message;
        updatePaused();
      };
      instance.run();
      setReady();
    },
    viewState.orientation,
    activeIndex
  );

  root.dataset.uiuxMenuRenderer = 'webgl';
  root.dataset.uiuxNodeCount = String(sketch.DISC_INSTANCE_COUNT);
  root.dataset.uiuxItemCount = String(items.length);
  document.documentElement.dataset.uiuxMenuInstances = String(Number(document.documentElement.dataset.uiuxMenuInstances || 0) + 1);

  resizeObserver = new ResizeObserver(() => sketch.resize());
  resizeObserver.observe(root);
  let menuInView = false;
  const updatePaused = () => {
    const waitingForAtlas = !sketch.textureReady && window.location.protocol !== 'file:';
    const paused = waitingForAtlas || document.hidden || !root.isConnected || !menuInView || root.dataset.uiuxMenuState === 'fallback';
    root.dataset.uiuxPaused = String(paused);
    sketch.setPaused(paused);
  };
  intersectionObserver = new IntersectionObserver(entries => {
    // Restoring scroll can batch an exit and re-entry; the latest entry wins.
    menuInView = Boolean(entries[entries.length - 1]?.isIntersecting);
    updatePaused();
  }, { rootMargin: '160px' });
  intersectionObserver.observe(root);

  const onKeyDown = event => {
    if (root.dataset.uiuxMenuState === 'fallback') return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      sketch.nudge(direction);
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      location.hash = activeItem.link;
    }
  };
  const onVisibility = updatePaused;
  root.addEventListener('keydown', onKeyDown);
  document.addEventListener('visibilitychange', onVisibility);

  return () => {
    if (disposed) return;
    disposed = true;
    copyObserver.disconnect();
    copyAnimations.forEach(animation => animation.cancel());
    copyAnimations.clear();
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    root.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('visibilitychange', onVisibility);
    viewState.orientation = sketch.control.orientation;
    sketch.destroy();
    document.documentElement.dataset.uiuxMenuInstances = String(Math.max(0, Number(document.documentElement.dataset.uiuxMenuInstances || 1) - 1));
  };
}

window.setupUiuxInfiniteMenu = setupUiuxInfiniteMenu;
window.dispatchEvent(new Event('uiux-infinite-menu-ready'));

})();
