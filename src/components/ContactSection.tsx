'use client';

import { useEffect, useRef } from 'react';

const VERTEX_SRC = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Flowing concentric light-line field, tinted toward the site's accent palette.
const FRAGMENT_SRC = `
  precision highp float;
  uniform vec2 resolution;
  uniform float time;

  void main(void) {
    vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
    float t = time * 0.045;
    float lineWidth = 0.0022;

    vec3 col = vec3(0.0);
    for (int j = 0; j < 3; j++) {
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float fj = float(j);
        col[j] += lineWidth * (fi * fi) / abs(
          fract(t - 0.012 * fj + fi * 0.011) * 5.0
          - length(uv)
          + mod(uv.x + uv.y, 0.22)
        );
      }
    }

    vec3 orange = vec3(1.0, 0.235, 0.0);
    vec3 cyan = vec3(0.0, 0.55, 0.62);
    vec3 mixed = orange * col.r + cyan * col.b + vec3(col.g) * 0.4;

    gl_FragColor = vec4(mixed, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function ContactSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;
    const glContext = gl as WebGLRenderingContext;

    const vs = compileShader(glContext, glContext.VERTEX_SHADER, VERTEX_SRC);
    const fs = compileShader(glContext, glContext.FRAGMENT_SHADER, FRAGMENT_SRC);
    if (!vs || !fs) return;

    const program = glContext.createProgram();
    if (!program) return;
    glContext.attachShader(program, vs);
    glContext.attachShader(program, fs);
    glContext.linkProgram(program);
    if (!glContext.getProgramParameter(program, glContext.LINK_STATUS)) {
      console.warn(glContext.getProgramInfoLog(program));
      return;
    }
    glContext.useProgram(program);

    const buffer = glContext.createBuffer();
    glContext.bindBuffer(glContext.ARRAY_BUFFER, buffer);
    glContext.bufferData(
      glContext.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      glContext.STATIC_DRAW
    );
    const posLoc = glContext.getAttribLocation(program, 'position');
    glContext.enableVertexAttribArray(posLoc);
    glContext.vertexAttribPointer(posLoc, 2, glContext.FLOAT, false, 0, 0);

    const timeLoc = glContext.getUniformLocation(program, 'time');
    const resLoc = glContext.getUniformLocation(program, 'resolution');

    let t = 0;
    let rafId: number | null = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(canvas!.clientWidth * dpr);
      const h = Math.floor(canvas!.clientHeight * dpr);
      if (canvas!.width !== w || canvas!.height !== h) {
        canvas!.width = w;
        canvas!.height = h;
        glContext.viewport(0, 0, w, h);
      }
    }

    function render() {
      resize();
      t += 0.045;
      glContext.uniform1f(timeLoc, t);
      glContext.uniform2f(resLoc, canvas!.width, canvas!.height);
      glContext.drawArrays(glContext.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(render);
    }

    function start() {
      if (rafId !== null) return;
      canvas!.classList.add('opacity-100');
      render();
    }
    function stop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) start();
          else stop();
        });
      },
      { threshold: 0.05 }
    );
    io.observe(section);

    window.addEventListener('resize', resize);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden px-8 py-40 text-center text-paper sm:px-5"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(10,10,10,0.15) 0%, rgba(10,10,10,0.55) 75%, rgba(10,10,10,0.85) 100%)'
        }}
      />
      <div className="relative z-[1] mb-6 font-mono text-[11px] uppercase tracking-[4px] text-paper/55">
        04 — Let&apos;s Talk
      </div>
      <h2 className="relative z-[1] mb-12 text-5xl font-bold leading-[0.95] tracking-[-4px] sm:text-[100px]">
        Got a project
        <br />
        in mind?
      </h2>
      <div className="relative z-[1] flex flex-col items-center gap-4">
        <a
          href="mailto:nghiemkha5312@gmail.com"
          className="inline-block border-b-2 border-paper font-mono text-sm tracking-[2px] text-paper transition-colors hover:border-accent hover:text-accent sm:text-lg"
        >
          nghiemkha5312@gmail.com
        </a>
        <a
          href="tel:+84931781915"
          className="inline-block border-b-2 border-paper font-mono text-sm tracking-[2px] text-paper transition-colors hover:border-accent hover:text-accent sm:text-lg"
        >
          (+84) 0931781915
        </a>
      </div>
    </section>
  );
}
