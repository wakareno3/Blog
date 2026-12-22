'use client'

import { MapPinIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'

// Realistic textured earth rendered with a tiny WebGL ray-sphere shader.
// Texture: NASA Blue Marble (public domain), /images/earth.jpg
const FRAG = `
precision highp float;
uniform sampler2D uTex;
uniform float uRot;
uniform float uTilt;
uniform vec2 uRes;
varying vec2 vUv;
const float PI = 3.14159265359;
void main() {
  vec2 p = (vUv * 2.0 - 1.0);
  p.x *= uRes.x / uRes.y;
  float r2 = dot(p, p);
  float R = 0.92;
  float glow = smoothstep(1.25, R, length(p)) * 0.35;
  vec3 col = vec3(0.35, 0.6, 1.0) * glow;
  float alpha = glow;
  if (r2 < R * R) {
    float z = sqrt(R * R - r2);
    vec3 n = normalize(vec3(p, z));
    float ct = cos(uTilt), st = sin(uTilt);
    vec3 d = vec3(n.x, ct * n.y - st * n.z, st * n.y + ct * n.z);
    float cr = cos(uRot), sr = sin(uRot);
    vec3 e = vec3(cr * d.x + sr * d.z, d.y, -sr * d.x + cr * d.z);
    float lat = asin(clamp(e.y, -1.0, 1.0));
    float lon = atan(e.x, e.z);
    vec2 uv = vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI);
    vec3 tex = texture2D(uTex, uv).rgb;
    vec3 sun = normalize(vec3(0.6, 0.45, 0.8));
    float diff = clamp(dot(n, sun), 0.0, 1.0);
    float fres = pow(1.0 - n.z, 2.5);
    col = tex * (0.72 + 0.55 * diff) + vec3(0.3, 0.55, 1.0) * fres * 0.55;
    float blat = radians(39.9042);
    float blon = radians(116.4074);
    vec3 b = vec3(cos(blat) * sin(blon), sin(blat), cos(blat) * cos(blon));
    float dist = acos(clamp(dot(e, b), -1.0, 1.0));
    float dot1 = smoothstep(0.035, 0.02, dist);
    float ring = smoothstep(0.012, 0.0, abs(dist - 0.07)) * 0.9;
    col = mix(col, vec3(1.0, 0.35, 0.3), max(dot1, ring));
    alpha = 1.0;
  }
  gl_FragColor = vec4(col, alpha);
}`
const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`

const Location = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{ x: number; rot: number } | null>(null)
  const rotRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true })
    if (!gl) return
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    const uTex = gl.getUniformLocation(prog, 'uTex')
    const uRot = gl.getUniformLocation(prog, 'uRot')
    const uTilt = gl.getUniformLocation(prog, 'uTilt')
    const uRes = gl.getUniformLocation(prog, 'uRes')
    gl.uniform1f(uTilt, 0.32)
    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    const img = new Image()
    img.src = '/images/earth.jpg'
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
    }
    let raf = 0
    const start = performance.now()
    const baseRot = 116.4074 * (Math.PI / 180)
    const render = (now: number) => {
      const size = canvas.clientWidth * 2
      if (size && canvas.width !== size) {
        canvas.width = size
        canvas.height = size
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      const auto = drag.current ? 0 : ((now - start) / 1000) * 0.03
      gl.uniform1f(uRot, baseRot + rotRef.current + auto)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1i(uTex, 0)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className='relative flex h-full w-full flex-col justify-between gap-6 overflow-hidden rounded-3xl p-4 lg:p-6'>
      <div className='relative z-10 flex items-center gap-2'>
        <MapPinIcon className='size-[18px]' />
        <h2 className='text-sm font-light'>China, Beijing</h2>
      </div>
      <div className='absolute inset-x-0 bottom-[-68%] mx-auto aspect-square w-[58%]'>
        <canvas
          ref={canvasRef}
          className='h-full w-full cursor-grab touch-none active:cursor-grabbing'
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, rot: rotRef.current }
            ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (drag.current) rotRef.current = drag.current.rot + (e.clientX - drag.current.x) * 0.008
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        />
      </div>
    </div>
  )
}

export default Location
