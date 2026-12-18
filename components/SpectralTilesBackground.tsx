"use client";

import {
  type CSSProperties,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type SpectralTilesRef = {
  replay: () => void;
};

export type SpectralTilesProps = {
  color?: string;
  glowColor?: string;
  backgroundColor?: string;
  grid?: number;
  gap?: number;
  thickness?: number;
  radius?: number;
  bevel?: number;
  density?: number;
  scatter?: number;
  heightVariance?: number;
  angle?: number;
  tilt?: number;
  perspective?: number;
  zoom?: number;
  lights?: number;
  lightIntensity?: number;
  lightSize?: number;
  edgeGlow?: number;
  rim?: number;
  frost?: number;
  grain?: number;
  fog?: number;
  speed?: number;
  interactive?: boolean;
  lift?: number;
  lean?: number;
  ripple?: boolean;
  intro?: boolean;
  seed?: number;
  className?: string;
  style?: CSSProperties;
};

type RippleWave = {
  x: number;
  z: number;
  radius: number;
  maxRadius: number;
  bandWidth: number;
  speed: number;
  alpha: number;
};

type CameraBasis = {
  pos: [number, number, number];
  dir: [number, number, number];
  forward: [number, number, number];
  right: [number, number, number];
  up: [number, number, number];
  tanHalfFov: number;
  camDist: number;
};

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uIntroFade;

uniform vec3 uCamPos;
uniform vec3 uCamForward;
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform float uTanHalfFov;
uniform float uAspect;
uniform float uCamDist;

uniform vec3 uGlassColor;
uniform vec3 uGlowColor;
uniform vec3 uBgColor;
uniform float uIsLightBg;

uniform float uGrid;
uniform float uGap;
uniform float uThickness;
uniform float uRadius;
uniform float uBevel;
uniform float uDensity;
uniform float uScatter;
uniform float uHeightVariance;
uniform float uSeed;

uniform int uLightCount;
uniform float uLightIntensity;
uniform float uLightSize;
uniform float uEdgeGlow;
uniform float uRim;
uniform float uFrost;
uniform float uGrain;
uniform float uFog;
uniform float uLift;
uniform vec3 uPointer;

uniform vec4 uLight0;
uniform vec4 uLight1;
uniform vec4 uLight2;
uniform vec4 uLight3;
uniform vec3 uLightCol0;
uniform vec3 uLightCol1;
uniform vec3 uLightCol2;
uniform vec3 uLightCol3;

uniform sampler2D uStateTex;

float hash21(vec2 p, float seed) {
  vec3 p3 = fract(vec3(p.xyx + seed * 17.13) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p, float seed) {
  float a = hash21(p, seed);
  float b = hash21(p + vec2(37.2, 91.7), seed + 5.1);
  return vec2(a, b);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i, 1.0);
  float b = hash21(i + vec2(1.0, 0.0), 1.0);
  float c = hash21(i + vec2(0.0, 1.0), 1.0);
  float d = hash21(i + vec2(1.0, 1.0), 1.0);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    v += amp * valueNoise(p);
    p = p * 2.07 + vec2(13.1, 7.7);
    amp *= 0.5;
  }
  return v;
}

float sdTile(
  vec3 p,
  float halfTile,
  float halfThick,
  float radius,
  float bevel,
  vec2 lean,
  out float outDxz
) {
  float cx = cos(lean.y);
  float sx = sin(lean.y);
  float cz = cos(-lean.x);
  float sz = sin(-lean.x);

  vec3 q = p;
  q = vec3(q.x, q.y * cx - q.z * sx, q.y * sx + q.z * cx);
  q = vec3(q.x * cz - q.y * sz, q.x * sz + q.y * cz, q.z);

  float r = min(radius, halfTile * 0.45);
  float b = min(bevel, min(halfThick * 0.82, halfTile * 0.24));
  vec2 xz = abs(q.xz) - (halfTile - r - b);
  float dXZ = length(max(xz, 0.0)) + min(max(xz.x, xz.y), 0.0) - r;
  outDxz = dXZ - b;

  float dY = abs(q.y) - (halfThick - b);
  vec2 w = vec2(dXZ, dY);
  return length(max(w, 0.0)) + min(max(w.x, w.y), 0.0) - b;
}

vec3 calcTileNormal(
  vec3 p,
  float halfTile,
  float halfThick,
  float radius,
  float bevel,
  vec2 lean
) {
  const float e = 0.0022;
  float unused;
  vec2 k = vec2(1.0, -1.0);
  return normalize(
    k.xyy * sdTile(p + k.xyy * e, halfTile, halfThick, radius, bevel, lean, unused) +
    k.yyx * sdTile(p + k.yyx * e, halfTile, halfThick, radius, bevel, lean, unused) +
    k.yxy * sdTile(p + k.yxy * e, halfTile, halfThick, radius, bevel, lean, unused) +
    k.xxx * sdTile(p + k.xxx * e, halfTile, halfThick, radius, bevel, lean, unused)
  );
}

void evalUnderLight(vec2 xz, out vec3 totalCol, out float totalScalar) {
  totalCol = vec3(0.0);
  totalScalar = 0.0;
  float spread = max(0.75, 2.35 * uLightSize);
  float invTwoSigma2 = 1.0 / (2.0 * spread * spread);

  for (int i = 0; i < 4; i++) {
    if (i >= uLightCount) break;
    vec4 lp = i == 0 ? uLight0 : (i == 1 ? uLight1 : (i == 2 ? uLight2 : uLight3));
    vec3 lc = i == 0 ? uLightCol0 : (i == 1 ? uLightCol1 : (i == 2 ? uLightCol2 : uLightCol3));
    vec2 diff = xz - lp.xy;
    float d2 = dot(diff, diff);
    float w = exp(-d2 * invTwoSigma2) * lp.z * uLightIntensity;
    totalCol += lc * w;
    totalScalar += w;
  }
}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 rd = normalize(
    uCamForward +
    uCamRight * (ndc.x * uAspect * uTanHalfFov) +
    uCamUp * (ndc.y * uTanHalfFov)
  );
  vec3 ro = uCamPos;

  // Base floor under-glow when looking between gaps
  float tPlane = rd.y < -0.0005 ? (-uThickness * 1.15 - ro.y) / rd.y : -1.0;
  vec3 floorBg = uBgColor;
  if (tPlane > 0.0) {
    vec2 floorXZ = ro.xz + tPlane * rd.xz;
    vec3 uCol;
    float uScal;
    evalUnderLight(floorXZ, uCol, uScal);
    float floorDist = length(floorXZ);
    float floorFog = 1.0 - exp(-max(0.0, tPlane - uCamDist * 0.65) / max(uGrid * 0.55, 1.0) * uFog * 2.2);
    float radialFade = smoothstep(uGrid * 0.34, uGrid * 0.62, floorDist) * clamp(uFog, 0.0, 1.0);
    float gapFog = clamp(max(floorFog, radialFade), 0.0, 1.0);
    float ptrGap = uPointer.z * pow(clamp(1.0 - length(floorXZ - uPointer.xy) / 2.65, 0.0, 1.0), 1.5);
    vec3 gapGlow = mix(uBgColor, uBgColor + uCol * 0.45 + uGlowColor * ptrGap * 0.42, uIntroFade);
    if (uIsLightBg > 0.5) {
      // Crisp stone seams between unlit tiles, glowing warm orange where lights or cursor pass
      vec3 litGapCol = mix(uBgColor * 0.885, mix(uGlowColor, uBgColor, 0.22), clamp(uScal * 0.62 + ptrGap * 0.85, 0.0, 1.0));
      gapGlow = mix(uBgColor, litGapCol, uIntroFade);
    }
    floorBg = mix(gapGlow, uBgColor, gapFog);
  }

  if (rd.y >= -0.0005) {
    gl_FragColor = vec4(uBgColor, 1.0);
    return;
  }

  float halfGrid = uGrid * 0.5;
  float maxY = uHeightVariance * 0.5 + max(0.0, uLift) * 0.38 + 0.08;
  float minY = -uThickness - uHeightVariance * 0.5 - 0.52;
  float tStart = max(0.0, (maxY - ro.y) / rd.y);
  float tEnd = (minY - ro.y) / rd.y;

  if (tEnd <= tStart) {
    gl_FragColor = vec4(floorBg, 1.0);
    return;
  }

  // Pad tStart slightly so overhanging leaning tiles near boundaries aren't clipped
  float tCursor = max(0.0, tStart - 0.04);
  vec3 pStart = ro + tCursor * rd;
  float ix = floor(pStart.x + halfGrid);
  float iz = floor(pStart.z + halfGrid);

  float stepX = rd.x >= 0.0 ? 1.0 : -1.0;
  float stepZ = rd.z >= 0.0 ? 1.0 : -1.0;
  float tDeltaX = abs(rd.x) > 1e-5 ? abs(1.0 / rd.x) : 1e6;
  float tDeltaZ = abs(rd.z) > 1e-5 ? abs(1.0 / rd.z) : 1e6;

  float nextBoundX = ix + (rd.x >= 0.0 ? 1.0 : 0.0) - halfGrid;
  float nextBoundZ = iz + (rd.z >= 0.0 ? 1.0 : 0.0) - halfGrid;
  float tMaxX = abs(rd.x) > 1e-5 ? (nextBoundX - ro.x) / rd.x : 1e6;
  float tMaxZ = abs(rd.z) > 1e-5 ? (nextBoundZ - ro.z) / rd.z : 1e6;

  float halfTile = max(0.18, 0.5 * (1.0 - clamp(uGap, 0.0, 0.45)));
  float halfThick = max(0.02, uThickness * 0.5);

  bool hit = false;
  float hitT = tEnd;
  vec3 hitLocal = vec3(0.0);
  vec3 hitCenter = vec3(0.0);
  vec2 hitLean = vec2(0.0);
  float hitLift = 0.0;
  float hitBaseH = 0.0;
  float hitVis = 1.0;
  float hitDxz = 0.0;
  vec2 hitCell = vec2(0.0);

  for (int step = 0; step < 12; step++) {
    float tCellOut = min(tEnd, min(tMaxX, tMaxZ));
    float tCellIn = max(tCursor, tStart - 0.02);

    if (tCellOut > tCellIn) {
      vec2 cell = vec2(ix, iz);
      float hKeep = hash21(cell, uSeed);

      if (hKeep <= uDensity) {
        vec2 randOff = (hash22(cell, uSeed + 11.3) - 0.5) * (uGap * 0.85 * uScatter);
        float baseH = (hash21(cell, uSeed + 29.7) - 0.5) * uHeightVariance;

        float tileLift = 0.0;
        vec2 tileLean = vec2(0.0);
        float tileVis = 1.0;

        if (ix >= 0.0 && ix < uGrid && iz >= 0.0 && iz < uGrid) {
          vec2 stUv = (cell + 0.5) / uGrid;
          vec4 st = texture2D(uStateTex, stUv);
          tileLift = (st.r * 255.0 - 128.0) / 255.0;
          tileLean = vec2(
            (st.g * 255.0 - 128.0) / 127.0,
            (st.b * 255.0 - 128.0) / 127.0
          ) * 0.22;
          tileVis = st.a;
        } else {
          tileVis = uIntroFade;
        }

        if (tileVis > 0.01) {
          vec3 center = vec3(
            ix - halfGrid + 0.5 + randOff.x,
            baseH - halfThick + tileLift,
            iz - halfGrid + 0.5 + randOff.y
          );

          float t = tCellIn;
          for (int m = 0; m < 14; m++) {
            vec3 p = ro + t * rd - center;
            float dxz;
            float d = sdTile(p, halfTile, halfThick, uRadius, uBevel, tileLean, dxz);
            if (d < 0.0015) {
              hit = true;
              hitT = t;
              hitLocal = p;
              hitCenter = center;
              hitLean = tileLean;
              hitLift = tileLift;
              hitBaseH = baseH;
              hitVis = tileVis;
              hitDxz = dxz;
              hitCell = cell;
              break;
            }
            t += max(d * 0.98, 0.0015);
            if (t > tCellOut) break;
          }
          if (hit) break;
        }
      }
    }

    if (tMaxX < tMaxZ) {
      tCursor = tMaxX;
      tMaxX += tDeltaX;
      ix += stepX;
    } else {
      tCursor = tMaxZ;
      tMaxZ += tDeltaZ;
      iz += stepZ;
    }
    if (tCursor > tEnd) break;
  }

  if (!hit) {
    gl_FragColor = vec4(floorBg, 1.0);
    return;
  }

  vec3 hitPos = ro + hitT * rd;
  vec3 n = calcTileNormal(hitLocal, halfTile, halfThick, uRadius, uBevel, hitLean);

  // Surface classification
  float isTop = smoothstep(0.32, 0.86, n.y);
  float isBevelOrSide = 1.0 - smoothstep(0.55, 0.97, n.y);
  float isSide = 1.0 - smoothstep(0.08, 0.55, n.y);

  // Distance inward from outer edge (0 at perimeter, 1 toward center)
  float edgeDist = clamp(-hitDxz / max(halfTile, 0.05), 0.0, 1.0);
  float edgeSpread = exp(-edgeDist * (4.4 / max(uEdgeGlow, 0.12))) * uEdgeGlow;

  // Under-tile light sampling
  vec3 uCol;
  float uScal;
  evalUnderLight(hitPos.xz, uCol, uScal);

  float leakBoost = 1.0 + max(0.0, hitLift) * 4.2 + max(0.0, -hitBaseH) * 2.5;
  float litStrength = clamp(uScal * 0.72, 0.0, 1.4);

  // Cursor proximity & ripple orange shift (site theme accent #F06432)
  float ptrDist = length(hitCenter.xz - uPointer.xy);
  float ptrProx = uPointer.z * pow(clamp(1.0 - ptrDist / 2.65, 0.0, 1.0), 1.45);
  float rippleFlush = clamp(max(0.0, hitLift) * 4.5, 0.0, 1.0);
  float hoverOrange = clamp(max(ptrProx, rippleFlush * 0.8), 0.0, 1.0);
  litStrength = max(litStrength, hoverOrange * 0.95);

  // Internal frosted smudges & micro-etching
  vec2 frostCoord = hitPos.xz * 3.4 + hash22(hitCell, uSeed + 3.1) * 10.0;
  float smudge = fbm(frostCoord);
  float microEtch = valueNoise(hitPos.xz * 28.0);
  float frostField = mix(0.5, smudge * 0.7 + microEtch * 0.3, clamp(uFrost, 0.0, 1.0));

  // Studio directional key & specular highlight
  vec3 viewDir = -rd;
  vec3 keyDir = normalize(vec3(-0.55, 0.8, 0.35));
  vec3 halfVec = normalize(keyDir + viewDir);
  float ndotl = max(dot(n, keyDir), 0.0);
  float spec = pow(max(dot(n, halfVec), 0.0), 36.0);
  float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);

  vec3 tileCol;

  if (uIsLightBg > 0.5) {
    // Frosted white/alabaster architectural glass on light background
    vec3 frostedWhite = mix(vec3(0.992, 0.988, 0.98), uGlassColor, 0.25);
    vec3 glassShadow = mix(uGlassColor * 0.84, vec3(0.74, 0.71, 0.66), 0.38);

    // Clear 3D bevel & face shading so every slab reads crisply on light backgrounds
    vec3 baseGlass = mix(glassShadow, frostedWhite, 0.36 + 0.64 * ndotl);

    // Light-mode color transmission: mix/tint toward drifting light color instead of clipping to white
    vec3 normUnderCol = uScal > 0.001 ? (uCol / uScal) : uGlowColor;
    vec3 lightTint = mix(normUnderCol, uGlowColor, 0.35);
    float underAmt = clamp(uScal * 0.55, 0.0, 0.92);
    float topMix = clamp(underAmt * (0.36 + 0.34 * frostField) + underAmt * edgeSpread * 0.48, 0.0, 0.78);
    baseGlass = mix(baseGlass, mix(lightTint * 0.92, lightTint, 0.55 + 0.45 * ndotl), topMix * isTop);

    // Bevel & side edge leak in rich orange/coral where light escapes between slabs
    vec3 rimTarget = mix(lightTint, uGlowColor * 0.92, 0.45);
    float rimAmt = clamp(underAmt * uRim * 0.68 * leakBoost, 0.0, 0.88);
    baseGlass = mix(baseGlass, rimTarget, isBevelOrSide * rimAmt);
    baseGlass = mix(baseGlass, uGlowColor * 0.86, isSide * clamp(underAmt * uRim * 0.45, 0.0, 0.7));

    // Shift nearby tiles smoothly into site theme orange (#F06432 / #F5CBB9 / #C84D20)
    vec3 orangeTop = mix(vec3(0.984, 0.910, 0.875), uGlowColor, 0.62);
    vec3 orangeShadow = mix(uGlowColor * 0.82, vec3(0.784, 0.302, 0.125), 0.45);
    vec3 orangeGlass = mix(orangeShadow, orangeTop, 0.38 + 0.62 * ndotl);
    orangeGlass = mix(orangeGlass, uGlowColor, isBevelOrSide * 0.45);
    baseGlass = mix(baseGlass, orangeGlass, hoverOrange * 0.85);

    // Crisp bevel specular highlight
    vec3 bevelHighlight = vec3(1.0) * (spec * 0.36 + fresnel * isBevelOrSide * 0.14);

    tileCol = baseGlass + bevelHighlight;
    tileCol = tileCol / (1.0 + max(vec3(0.0), tileCol - 0.94) * 0.5);
  } else {
    // Deep translucent glass on dark background
    vec3 deepGlass = mix(uGlassColor, uGlowColor, hoverOrange * 0.65) * (0.28 + 0.45 * ndotl) * (0.85 + 0.3 * frostField);
    vec3 underTransmit = (uCol * 0.55 + uGlowColor * (uScal * 0.25 + hoverOrange * 0.45)) * (0.25 + 0.45 * frostField);
    vec3 edgeLight = (uCol * 0.75 + uGlowColor * (uScal * 0.55 + hoverOrange * 0.6)) * edgeSpread * 0.55;
    vec3 rimLeak = (uGlowColor * (0.7 + hoverOrange * 0.5) + uCol * 0.5) * isBevelOrSide * uRim * 0.75 * leakBoost * (0.35 + uScal + hoverOrange * 0.5);
    vec3 specCol = mix(uGlowColor, vec3(1.0), 0.45) * (spec * 0.34 + fresnel * isBevelOrSide * 0.2);
    tileCol = deepGlass + underTransmit * isTop + edgeLight * isTop + rimLeak + specCol;
    tileCol = tileCol / (1.0 + max(vec3(0.0), tileCol - 0.85) * 0.65);
  }

  // Film grain on lit glass (unlit areas stay clean)
  float grainNoise = hash21(gl_FragCoord.xy, fract(uTime * 19.3) * 100.0) - 0.5;
  float litMask = clamp(litStrength * 0.85 + isBevelOrSide * 0.25, 0.0, 1.0);
  tileCol += grainNoise * uGrain * 0.055 * litMask;

  // Intro opacity fade against floor background
  tileCol = mix(floorBg, tileCol, clamp(hitVis, 0.0, 1.0));

  // Distance + radial horizon fog into backgroundColor
  float relDist = (hitT - uCamDist * 0.74) / max(uGrid * 0.58, 1.0);
  float depthFog = 1.0 - exp(-max(0.0, relDist) * uFog * 2.15);
  float radialDist = length(hitPos.xz) / max(uGrid * 0.52, 1.0);
  float radialFog = smoothstep(0.62, 1.16, radialDist) * clamp(uFog, 0.0, 1.0);
  float fogMix = clamp(max(depthFog, radialFog * 0.94), 0.0, 1.0);

  vec3 finalCol = mix(tileCol, uBgColor, fogMix);
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function hexToRgb01(hex: string, fallback: [number, number, number]): [number, number, number] {
  const cleaned = hex.trim().replace(/^#/, "");
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return [r / 255, g / 255, b / 255];
    }
  } else if (cleaned.length === 6) {
    const r = parseInt(cleaned.slice(0, 2), 16);
    const g = parseInt(cleaned.slice(2, 4), 16);
    const b = parseInt(cleaned.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return [r / 255, g / 255, b / 255];
    }
  }
  return fallback;
}

function rgbLuma(rgb: [number, number, number]): number {
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function normalize3(v: [number, number, number]): [number, number, number] {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function cross3(
  a: [number, number, number],
  b: [number, number, number],
): [number, number, number] {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function computeCameraBasis(
  angleDeg: number,
  tiltDeg: number,
  perspectiveDeg: number,
  zoom: number,
  grid: number,
  aspect: number,
): CameraBasis {
  const yaw = (angleDeg * Math.PI) / 180;
  const pitch = (clamp(tiltDeg, 8, 88) * Math.PI) / 180;
  const fov = (clamp(perspectiveDeg, 8, 75) * Math.PI) / 180;

  const dir: [number, number, number] = normalize3([
    Math.sin(yaw) * Math.cos(pitch),
    Math.sin(pitch),
    Math.cos(yaw) * Math.cos(pitch),
  ]);

  const baseTan = Math.tan(fov * 0.5);
  const aspectComp = Math.min(1, Math.pow(Math.max(0.35, aspect), 0.45));
  const tanHalfFov = baseTan / aspectComp;
  const camDist = (grid * 0.27) / (Math.max(0.2, zoom) * baseTan);

  const pos: [number, number, number] = [
    dir[0] * camDist,
    dir[1] * camDist,
    dir[2] * camDist,
  ];
  const forward = normalize3([-dir[0], -dir[1], -dir[2]]);
  const right = normalize3(cross3(forward, [0, 1, 0]));
  const up = normalize3(cross3(right, forward));

  return { pos, dir, forward, right, up, tanHalfFov, camDist };
}

function projectClientToFloor(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  cam: CameraBasis,
  aspect: number,
): { x: number; z: number } | null {
  if (rect.width <= 0 || rect.height <= 0) return null;
  const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
  const ny = 1 - ((clientY - rect.top) / rect.height) * 2;

  const rdx =
    cam.forward[0] +
    cam.right[0] * (nx * aspect * cam.tanHalfFov) +
    cam.up[0] * (ny * cam.tanHalfFov);
  const rdy =
    cam.forward[1] +
    cam.right[1] * (nx * aspect * cam.tanHalfFov) +
    cam.up[1] * (ny * cam.tanHalfFov);
  const rdz =
    cam.forward[2] +
    cam.right[2] * (nx * aspect * cam.tanHalfFov) +
    cam.up[2] * (ny * cam.tanHalfFov);

  const len = Math.hypot(rdx, rdy, rdz) || 1;
  const dy = rdy / len;
  if (dy >= -0.001) return null;

  const t = -cam.pos[1] / dy;
  if (t <= 0) return null;

  return {
    x: cam.pos[0] + (rdx / len) * t,
    z: cam.pos[2] + (rdz / len) * t,
  };
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function buildLightPalette(
  glassRgb: [number, number, number],
  glowRgb: [number, number, number],
  isLightBg: boolean,
): [
  [number, number, number],
  [number, number, number],
  [number, number, number],
  [number, number, number],
] {
  if (isLightBg) {
    // Harmonious warm editorial palette anchored around glowColor (#F06432) and theme tokens
    const softPeach: [number, number, number] = [
      clamp(glowRgb[0] * 0.65 + 0.35, 0, 1),
      clamp(glowRgb[1] * 0.6 + 0.32, 0, 1),
      clamp(glowRgb[2] * 0.6 + 0.3, 0, 1),
    ];
    const deepCoral: [number, number, number] = [
      clamp(glowRgb[0] * 0.85, 0, 1),
      clamp(glowRgb[1] * 0.78, 0, 1),
      clamp(glowRgb[2] * 0.72, 0, 1),
    ];
    const warmCream: [number, number, number] = [
      clamp(glowRgb[0] * 0.35 + glassRgb[0] * 0.65, 0, 1),
      clamp(glowRgb[1] * 0.35 + glassRgb[1] * 0.65, 0, 1),
      clamp(glowRgb[2] * 0.35 + glassRgb[2] * 0.65, 0, 1),
    ];
    return [glowRgb, softPeach, deepCoral, warmCream];
  }

  const midGlow: [number, number, number] = [
    (glassRgb[0] + glowRgb[0]) * 0.55,
    (glassRgb[1] + glowRgb[1]) * 0.55,
    (glassRgb[2] + glowRgb[2]) * 0.55,
  ];
  const coolShift: [number, number, number] = [
    clamp(glassRgb[0] * 0.85 + 0.12, 0, 1),
    clamp(glassRgb[1] * 1.1 + 0.08, 0, 1),
    clamp(glowRgb[2] * 0.95, 0, 1),
  ];
  return [glowRgb, midGlow, coolShift, glassRgb];
}

/**
 * Custom Spectral Tiles background inspired by React Bits Pro's Spectral Tiles:
 * Frosted 3D beveled glass slabs lit from below by drifting warm light sources,
 * tuned by default to the site's light editorial `#F7F6F2` / `#F06432` palette.
 */
export const SpectralTilesBackground = forwardRef<
  SpectralTilesRef,
  SpectralTilesProps
>(function SpectralTilesBackground(
  {
    color = "#EAE8E1",
    glowColor = "#F06432",
    backgroundColor = "#F7F6F2",
    grid = 16,
    gap = 0.06,
    thickness = 0.12,
    radius = 0.07,
    bevel = 0.025,
    density = 0.94,
    scatter = 0.9,
    heightVariance = 0.08,
    angle = 45,
    tilt = 44,
    perspective = 24,
    zoom = 1,
    lights = 4,
    lightIntensity = 1,
    lightSize = 1,
    edgeGlow = 1,
    rim = 1,
    frost = 0.5,
    grain = 0.3,
    fog = 0.7,
    speed = 1,
    interactive = true,
    lift = 1,
    lean = 1,
    ripple = true,
    intro = true,
    seed = 7,
    className = "",
    style,
  },
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const replayFnRef = useRef<(() => void) | null>(null);
  const redrawNowRef = useRef<(() => void) | null>(null);
  const livePropsRef = useRef({
    color,
    glowColor,
    backgroundColor,
    gap,
    thickness,
    radius,
    bevel,
    density,
    scatter,
    heightVariance,
    angle,
    tilt,
    perspective,
    zoom,
    lights,
    lightIntensity,
    lightSize,
    edgeGlow,
    rim,
    frost,
    grain,
    fog,
    speed,
    interactive,
    lift,
    lean,
    ripple,
    intro,
    seed,
  });

  useIsomorphicLayoutEffect(() => {
    livePropsRef.current = {
      color,
      glowColor,
      backgroundColor,
      gap,
      thickness,
      radius,
      bevel,
      density,
      scatter,
      heightVariance,
      angle,
      tilt,
      perspective,
      zoom,
      lights,
      lightIntensity,
      lightSize,
      edgeGlow,
      rim,
      frost,
      grain,
      fog,
      speed,
      interactive,
      lift,
      lean,
      ripple,
      intro,
      seed,
    };
    redrawNowRef.current?.();
  }, [
    angle,
    backgroundColor,
    bevel,
    color,
    density,
    edgeGlow,
    fog,
    frost,
    gap,
    glowColor,
    grain,
    heightVariance,
    interactive,
    intro,
    lean,
    lift,
    lightIntensity,
    lightSize,
    lights,
    perspective,
    radius,
    rim,
    ripple,
    scatter,
    seed,
    speed,
    thickness,
    tilt,
    zoom,
  ]);

  useImperativeHandle(
    ref,
    () => ({
      replay: () => {
        replayFnRef.current?.();
      },
    }),
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.useProgram(program);

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPosLoc = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPosLoc);
    gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

    const gridSize = clamp(Math.round(grid), 4, 32);
    const tileCount = gridSize * gridSize;
    const stateData = new Uint8Array(tileCount * 4);
    const tileLiftArr = new Float32Array(tileCount);
    const tileLeanXArr = new Float32Array(tileCount);
    const tileLeanZArr = new Float32Array(tileCount);

    const stateTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, stateTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      gridSize,
      gridSize,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      stateData,
    );

    const uniforms = {
      uResolution: gl.getUniformLocation(program, "uResolution"),
      uTime: gl.getUniformLocation(program, "uTime"),
      uIntroFade: gl.getUniformLocation(program, "uIntroFade"),
      uCamPos: gl.getUniformLocation(program, "uCamPos"),
      uCamForward: gl.getUniformLocation(program, "uCamForward"),
      uCamRight: gl.getUniformLocation(program, "uCamRight"),
      uCamUp: gl.getUniformLocation(program, "uCamUp"),
      uTanHalfFov: gl.getUniformLocation(program, "uTanHalfFov"),
      uAspect: gl.getUniformLocation(program, "uAspect"),
      uCamDist: gl.getUniformLocation(program, "uCamDist"),
      uGlassColor: gl.getUniformLocation(program, "uGlassColor"),
      uGlowColor: gl.getUniformLocation(program, "uGlowColor"),
      uBgColor: gl.getUniformLocation(program, "uBgColor"),
      uIsLightBg: gl.getUniformLocation(program, "uIsLightBg"),
      uGrid: gl.getUniformLocation(program, "uGrid"),
      uGap: gl.getUniformLocation(program, "uGap"),
      uThickness: gl.getUniformLocation(program, "uThickness"),
      uRadius: gl.getUniformLocation(program, "uRadius"),
      uBevel: gl.getUniformLocation(program, "uBevel"),
      uDensity: gl.getUniformLocation(program, "uDensity"),
      uScatter: gl.getUniformLocation(program, "uScatter"),
      uHeightVariance: gl.getUniformLocation(program, "uHeightVariance"),
      uSeed: gl.getUniformLocation(program, "uSeed"),
      uLightCount: gl.getUniformLocation(program, "uLightCount"),
      uLightIntensity: gl.getUniformLocation(program, "uLightIntensity"),
      uLightSize: gl.getUniformLocation(program, "uLightSize"),
      uEdgeGlow: gl.getUniformLocation(program, "uEdgeGlow"),
      uRim: gl.getUniformLocation(program, "uRim"),
      uFrost: gl.getUniformLocation(program, "uFrost"),
      uGrain: gl.getUniformLocation(program, "uGrain"),
      uFog: gl.getUniformLocation(program, "uFog"),
      uLift: gl.getUniformLocation(program, "uLift"),
      uPointer: gl.getUniformLocation(program, "uPointer"),
      uLight0: gl.getUniformLocation(program, "uLight0"),
      uLight1: gl.getUniformLocation(program, "uLight1"),
      uLight2: gl.getUniformLocation(program, "uLight2"),
      uLight3: gl.getUniformLocation(program, "uLight3"),
      uLightCol0: gl.getUniformLocation(program, "uLightCol0"),
      uLightCol1: gl.getUniformLocation(program, "uLightCol1"),
      uLightCol2: gl.getUniformLocation(program, "uLightCol2"),
      uLightCol3: gl.getUniformLocation(program, "uLightCol3"),
      uStateTex: gl.getUniformLocation(program, "uStateTex"),
    };

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    let prefersReducedMotion = reducedMotionQuery.matches;
    let supportsHover = hoverQuery.matches;

    let width = 1;
    let height = 1;
    let aspect = 1;
    const initProps = livePropsRef.current;
    let cam = computeCameraBasis(
      initProps.angle,
      initProps.tilt,
      initProps.perspective,
      initProps.zoom,
      gridSize,
      1,
    );

    let rafId = 0;
    let isInView = true;
    let lastTime = performance.now();
    let elapsedTime = 0;
    let introTime = initProps.intro && !prefersReducedMotion ? 0 : 10;

    let pointerInside = false;
    let pointerStrength = 0;
    let targetWorldX = 0;
    let targetWorldZ = 0;
    let smoothWorldX = 0;
    let smoothWorldZ = 0;
    let ripples: RippleWave[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      aspect = rect.width / rect.height;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      const p = livePropsRef.current;
      cam = computeCameraBasis(
        p.angle,
        p.tilt,
        p.perspective,
        p.zoom,
        gridSize,
        aspect,
      );
    };

    const updateSimulationAndDraw = (dt: number) => {
      const props = livePropsRef.current;
      const glassRgb = hexToRgb01(props.color, [0.918, 0.91, 0.882]);
      const glowRgb = hexToRgb01(props.glowColor, [0.941, 0.392, 0.196]);
      const bgRgb = hexToRgb01(props.backgroundColor, [0.969, 0.965, 0.949]);
      const isLightBg = rgbLuma(bgRgb) > 0.5 ? 1 : 0;
      const lightPalette = buildLightPalette(
        glassRgb,
        glowRgb,
        isLightBg > 0.5,
      );
      const lightCount = clamp(Math.round(props.lights), 1, 4);

      cam = computeCameraBasis(
        props.angle,
        props.tilt,
        props.perspective,
        props.zoom,
        gridSize,
        aspect,
      );

      if (!prefersReducedMotion) {
        elapsedTime += dt * props.speed;
        introTime += dt;
      }

      const activeHover =
        pointerInside &&
        props.interactive &&
        supportsHover &&
        !prefersReducedMotion;
      if (activeHover) {
        const follow = 1 - Math.exp(-12 * dt);
        smoothWorldX += (targetWorldX - smoothWorldX) * follow;
        smoothWorldZ += (targetWorldZ - smoothWorldZ) * follow;
        pointerStrength += (1 - pointerStrength) * (1 - Math.exp(-14 * dt));
      } else {
        pointerStrength *= Math.exp(-7.5 * dt);
        if (pointerStrength < 0.002) pointerStrength = 0;
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += r.speed * dt;
        const prog = r.radius / r.maxRadius;
        r.alpha = Math.max(0, 1 - prog * prog);
        if (r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      const halfGrid = gridSize * 0.5;
      const maxDepth = gridSize * 0.72;
      const hoverRadius = 2.65;

      for (let iz = 0; iz < gridSize; iz += 1) {
        const tz = iz - halfGrid + 0.5;
        for (let ix = 0; ix < gridSize; ix += 1) {
          const idx = iz * gridSize + ix;
          const tx = ix - halfGrid + 0.5;

          // Front-to-back intro timing
          let introLiftOffset = 0;
          let introVis = 1;
          if (props.intro && !prefersReducedMotion && introTime < 1.8) {
            const depthScore = tx * cam.dir[0] + tz * cam.dir[2];
            const frontToBack = clamp(
              (maxDepth - depthScore) / (2 * maxDepth),
              0,
              1,
            );
            const delay = frontToBack * 0.65;
            const p = clamp((introTime - delay) / 0.55, 0, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            introLiftOffset = -(1 - ease) * 0.42;
            introVis = clamp(p / 0.35, 0, 1);
          }

          let targetLift = 0;
          let targetLeanX = 0;
          let targetLeanZ = 0;

          if (
            pointerInside &&
            props.interactive &&
            supportsHover &&
            !prefersReducedMotion
          ) {
            const dx = smoothWorldX - tx;
            const dz = smoothWorldZ - tz;
            const dist = Math.hypot(dx, dz);
            if (dist < hoverRadius) {
              const norm = 1 - dist / hoverRadius;
              const swell = Math.pow(norm, 1.55);
              targetLift += swell * 0.16 * props.lift;

              const dirLen = Math.max(dist, 0.35);
              const leanStrength = swell * 0.68 * props.lean;
              targetLeanX += (dx / dirLen) * leanStrength;
              targetLeanZ += (dz / dirLen) * leanStrength;
            }
          }

          if (props.ripple && !prefersReducedMotion) {
            for (const wave of ripples) {
              const dx = tx - wave.x;
              const dz = tz - wave.z;
              const d = Math.hypot(dx, dz);
              const band = Math.abs(d - wave.radius);
              if (band < wave.bandWidth) {
                const crest =
                  Math.cos((band / wave.bandWidth) * (Math.PI * 0.5)) *
                  wave.alpha;
                targetLift += crest * 0.18 * props.lift;
                if (d > 0.1) {
                  const slope =
                    Math.sin(((d - wave.radius) / wave.bandWidth) * Math.PI) *
                    wave.alpha *
                    0.35 *
                    props.lean;
                  targetLeanX += (dx / d) * slope;
                  targetLeanZ += (dz / d) * slope;
                }
              }
            }
          }

          const riseLerp = prefersReducedMotion ? 1 : 1 - Math.exp(-14 * dt);
          const settleLerp = prefersReducedMotion ? 1 : 1 - Math.exp(-7.5 * dt);
          const kLift = targetLift > tileLiftArr[idx] ? riseLerp : settleLerp;
          tileLiftArr[idx] += (targetLift - tileLiftArr[idx]) * kLift;
          tileLeanXArr[idx] += (targetLeanX - tileLeanXArr[idx]) * riseLerp;
          tileLeanZArr[idx] += (targetLeanZ - tileLeanZArr[idx]) * riseLerp;

          const netLift = clamp(tileLiftArr[idx] + introLiftOffset, -0.5, 0.5);
          const lX = clamp(tileLeanXArr[idx], -1, 1);
          const lZ = clamp(tileLeanZArr[idx], -1, 1);

          const off = idx * 4;
          stateData[off] = clamp(Math.round(netLift * 255 + 128), 0, 255);
          stateData[off + 1] = clamp(Math.round(lX * 127 + 128), 0, 255);
          stateData[off + 2] = clamp(Math.round(lZ * 127 + 128), 0, 255);
          stateData[off + 3] = clamp(Math.round(introVis * 255), 0, 255);
        }
      }

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, stateTex);
      gl.texSubImage2D(
        gl.TEXTURE_2D,
        0,
        0,
        0,
        gridSize,
        gridSize,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        stateData,
      );

      // Compute 4 drifting under-glass lights
      const orbit = gridSize * 0.28;
      const t = elapsedTime;
      const s = props.seed * 1.37;
      const l0: [number, number, number, number] = [
        Math.sin(t * 0.43 + s) * orbit,
        Math.cos(t * 0.37 + s * 0.7) * orbit,
        1.0,
        0,
      ];
      const l1: [number, number, number, number] = [
        Math.cos(t * 0.31 + s * 1.9 + 1.4) * orbit * 0.9,
        Math.sin(t * 0.47 + s * 1.2 + 2.1) * orbit * 0.95,
        0.92,
        0,
      ];
      const l2: [number, number, number, number] = [
        Math.sin(t * 0.52 + s * 2.3 + 3.7) * orbit * 1.05,
        Math.cos(t * 0.29 + s * 0.5 + 4.2) * orbit * 0.85,
        0.88,
        0,
      ];
      const l3: [number, number, number, number] = [
        Math.cos(t * 0.39 + s * 0.8 + 5.1) * orbit * 0.75,
        Math.sin(t * 0.33 + s * 1.7 + 0.9) * orbit * 1.05,
        0.82,
        0,
      ];

      const introFade =
        props.intro && !prefersReducedMotion
          ? clamp(introTime / 0.85, 0, 1)
          : 1;

      gl.uniform2f(uniforms.uResolution, width, height);
      gl.uniform1f(uniforms.uTime, elapsedTime);
      gl.uniform1f(uniforms.uIntroFade, introFade);
      gl.uniform3f(uniforms.uCamPos, cam.pos[0], cam.pos[1], cam.pos[2]);
      gl.uniform3f(
        uniforms.uCamForward,
        cam.forward[0],
        cam.forward[1],
        cam.forward[2],
      );
      gl.uniform3f(uniforms.uCamRight, cam.right[0], cam.right[1], cam.right[2]);
      gl.uniform3f(uniforms.uCamUp, cam.up[0], cam.up[1], cam.up[2]);
      gl.uniform1f(uniforms.uTanHalfFov, cam.tanHalfFov);
      gl.uniform1f(uniforms.uAspect, aspect);
      gl.uniform1f(uniforms.uCamDist, cam.camDist);

      gl.uniform3f(uniforms.uGlassColor, glassRgb[0], glassRgb[1], glassRgb[2]);
      gl.uniform3f(uniforms.uGlowColor, glowRgb[0], glowRgb[1], glowRgb[2]);
      gl.uniform3f(uniforms.uBgColor, bgRgb[0], bgRgb[1], bgRgb[2]);
      gl.uniform1f(uniforms.uIsLightBg, isLightBg);

      gl.uniform1f(uniforms.uGrid, gridSize);
      gl.uniform1f(uniforms.uGap, props.gap);
      gl.uniform1f(uniforms.uThickness, props.thickness);
      gl.uniform1f(uniforms.uRadius, props.radius);
      gl.uniform1f(uniforms.uBevel, props.bevel);
      gl.uniform1f(uniforms.uDensity, props.density);
      gl.uniform1f(uniforms.uScatter, props.scatter);
      gl.uniform1f(uniforms.uHeightVariance, props.heightVariance);
      gl.uniform1f(uniforms.uSeed, props.seed);

      gl.uniform1i(uniforms.uLightCount, lightCount);
      gl.uniform1f(uniforms.uLightIntensity, props.lightIntensity);
      gl.uniform1f(uniforms.uLightSize, props.lightSize);
      gl.uniform1f(uniforms.uEdgeGlow, props.edgeGlow);
      gl.uniform1f(uniforms.uRim, props.rim);
      gl.uniform1f(uniforms.uFrost, props.frost);
      gl.uniform1f(uniforms.uGrain, props.grain);
      gl.uniform1f(uniforms.uFog, props.fog);
      gl.uniform1f(uniforms.uLift, props.lift);
      gl.uniform3f(uniforms.uPointer, smoothWorldX, smoothWorldZ, pointerStrength);

      gl.uniform4f(uniforms.uLight0, l0[0], l0[1], l0[2], l0[3]);
      gl.uniform4f(uniforms.uLight1, l1[0], l1[1], l1[2], l1[3]);
      gl.uniform4f(uniforms.uLight2, l2[0], l2[1], l2[2], l2[3]);
      gl.uniform4f(uniforms.uLight3, l3[0], l3[1], l3[2], l3[3]);
      gl.uniform3fv(uniforms.uLightCol0, lightPalette[0]);
      gl.uniform3fv(uniforms.uLightCol1, lightPalette[1]);
      gl.uniform3fv(uniforms.uLightCol2, lightPalette[2]);
      gl.uniform3fv(uniforms.uLightCol3, lightPalette[3]);
      gl.uniform1i(uniforms.uStateTex, 0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    redrawNowRef.current = () => {
      updateSimulationAndDraw(0);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (document.hidden || prefersReducedMotion || !isInView) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      updateSimulationAndDraw(dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!rafId && !prefersReducedMotion && !document.hidden && isInView) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    replayFnRef.current = () => {
      introTime = 0;
      if (prefersReducedMotion) {
        updateSimulationAndDraw(0);
      } else {
        schedule();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (
        !livePropsRef.current.interactive ||
        prefersReducedMotion ||
        e.pointerType === "touch" ||
        !supportsHover
      ) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        pointerInside = false;
        return;
      }
      const hit = projectClientToFloor(e.clientX, e.clientY, rect, cam, aspect);
      if (!hit) {
        pointerInside = false;
        return;
      }
      if (!pointerInside) {
        smoothWorldX = hit.x;
        smoothWorldZ = hit.z;
      }
      targetWorldX = hit.x;
      targetWorldZ = hit.z;
      pointerInside = true;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!livePropsRef.current.ripple || prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        return;
      }
      const hit = projectClientToFloor(e.clientX, e.clientY, rect, cam, aspect);
      if (!hit) return;
      if (ripples.length >= 6) ripples.shift();
      ripples.push({
        x: hit.x,
        z: hit.z,
        radius: 0,
        maxRadius: Math.max(10, gridSize * 0.85),
        bandWidth: 2.2,
        speed: 9.5,
        alpha: 1,
      });
    };

    const handlePointerLeave = () => {
      pointerInside = false;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pointerInside = false;
        pointerStrength = 0;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        schedule();
      }
    };

    const handleMediaChange = () => {
      prefersReducedMotion = reducedMotionQuery.matches;
      supportsHover = hoverQuery.matches;
      if (prefersReducedMotion) {
        pointerInside = false;
        pointerStrength = 0;
        ripples = [];
        introTime = 10;
        tileLiftArr.fill(0);
        tileLeanXArr.fill(0);
        tileLeanZArr.fill(0);
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        updateSimulationAndDraw(0);
      } else {
        schedule();
      }
    };

    resize();
    updateSimulationAndDraw(0);
    if (!prefersReducedMotion) {
      schedule();
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resize();
            if (prefersReducedMotion) updateSimulationAndDraw(0);
          })
        : null;
    resizeObserver?.observe(canvas);

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isInView = entry.isIntersecting;
              if (isInView) {
                schedule();
              } else {
                pointerInside = false;
                if (rafId) {
                  window.cancelAnimationFrame(rafId);
                  rafId = 0;
                }
              }
            },
            { threshold: 0.01 },
          )
        : null;
    intersectionObserver?.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("blur", handlePointerLeave);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleMediaChange);
    hoverQuery.addEventListener("change", handleMediaChange);

    return () => {
      replayFnRef.current = null;
      redrawNowRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("blur", handlePointerLeave);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleMediaChange);
      hoverQuery.removeEventListener("change", handleMediaChange);

      gl.deleteTexture(stateTex);
      gl.deleteBuffer(quadBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [grid]);

  const hasPositionClass = /\b(fixed|absolute|relative|sticky)\b/.test(
    className,
  );

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${hasPositionClass ? "" : "absolute "}inset-0 z-0 h-full w-full ${className}`}
      style={style}
    />
  );
});

export { SpectralTilesBackground as SpectralTiles };
export default SpectralTilesBackground;
