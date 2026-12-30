import { useEffect, useRef } from 'react';

/**
 * Фон первого экрана: край тёмной планеты, по которому течёт свет.
 * Один прямоугольник и короткий шейдер, без библиотек. Рисует 30 кадров в секунду
 * в пониженном разрешении и останавливается, когда его не видно.
 */
const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAG = `
precision highp float;
uniform vec2 r;uniform float t,h;uniform vec2 m;
float H(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
float F(vec2 p){return .55*N(p)+.3*N(p*2.1+7.)+.15*N(p*4.3+3.);}
float S(vec2 p,float k){vec2 i=floor(p*k),f=fract(p*k)-.5;float s=H(i);vec2 o=(vec2(H(i+3.1),H(i+9.7))-.5)*.7;return step(.9,s)*smoothstep(.09,.0,length(f-o))*(.45+.55*sin(t*(.4+s)+s*60.));}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
  float R=max(.75,r.x/r.y*.92);
  vec2 q=p-vec2(m.x*.012,h-R+m.y*.008);
  float l=length(q),d=l-R,a=atan(q.x,q.y);
  vec3 violet=vec3(.45,.22,1.),blue=vec3(.12,.36,1.),ice=vec3(.45,.9,1.);
  vec3 tone=mix(violet,blue,smoothstep(-.75,.75,a+.15*sin(t*.1)));
  vec3 c=vec3(.018,.018,.032);
  float out_=smoothstep(-.002,.004,d);
  c+=out_*(S(p+m*.004,26.)*.55+S(p+m*.009+4.,14.)*.8)*vec3(.75,.84,1.);
  float flow=F(vec2(a*5.+t*.035,d*9.-t*.05));
  float rays=F(vec2(a*16.-t*.05,d*2.5));
  c+=out_*tone*exp(-d*5.5)*(.18+.75*flow*rays);
  float edge=smoothstep(1.15,.05,abs(a+.12));
  c+=tone*exp(-abs(d)*46.)*.75*edge;
  float k=exp(-pow((a-.62*sin(t*.16))*5.,2.));
  c+=mix(tone,ice,.55)*exp(-abs(d)*230.)*(.75*edge+1.1*k);
  c+=ice*exp(-abs(d)*38.)*k*.28;
  c+=(1.-out_)*tone*exp(d*13.)*.13*edge;
  c+=(H(gl_FragCoord.xy+fract(t))-.5)/200.;
  gl_FragColor=vec4(c,1.);
}`;

export const VoidCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.parentElement!;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return; // остаётся градиент из CSS

    const program = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const attr = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(program, n);
    const [ur, ut, uh, um] = [u('r'), u('t'), u('h'), u('m')];

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, last = 0, time = 12, visible = true;
    let mx = 0, my = 0, tx = 0, ty = 0;

    const draw = () => {
      gl.uniform1f(ut, time);
      gl.uniform2f(um, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = now - last;
      if (dt < 30) return;
      last = now;
      time += Math.min(dt, 100) / 1000;
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      draw();
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !still.matches) frame = requestAnimationFrame(tick);
      else draw();
    };
    const resize = () => {
      const w = canvas.clientWidth, hgt = canvas.clientHeight;
      if (!w || !hgt) return;
      const k = Math.min(1, 1300 / w);
      canvas.width = Math.round(w * k);
      canvas.height = Math.round(hgt * k);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(ur, canvas.width, canvas.height);
      // Горизонт проходит между логотипом и заголовком
      const mark = hero.querySelector<HTMLElement>('[data-horizon]');
      const y = mark ? mark.offsetTop + mark.offsetHeight / 2 : hgt * 0.5;
      gl.uniform1f(uh, 0.5 - y / hgt);
      draw();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = 1 - (e.clientY / innerHeight) * 2;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; sync(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    still.addEventListener('change', sync);
    addEventListener('pointermove', move, { passive: true });
    resize();
    canvas.dataset.on = '';

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      still.removeEventListener('change', sync);
      removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} className="void" aria-hidden="true" />;
};
