import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { avancar, criarPapel, largar, mover, reiniciar, segurar, soprar } from './papel';
import { carregarFontes, desenharCarimbo, desenharTicket, desenharVerso } from './desenhar';

const TOPO = 1.72;
const FRENTE = 0.66;
const SEGUNDOS_IMPRIMINDO = 2.4;
const SEGUNDOS_CAINDO = 0.75;

function criarCena() {
  const papel = criarPapel({ topo: TOPO, z: FRENTE });
  const { colunas, linhas } = papel;

  const geometria = new THREE.BufferGeometry();
  const posicao = new THREE.BufferAttribute(papel.pos, 3).setUsage(THREE.DynamicDrawUsage);
  geometria.setAttribute('position', posicao);
  const uv = new Float32Array(colunas * linhas * 2);
  const indices = [];
  for (let l = 0; l < linhas; l++) {
    for (let c = 0; c < colunas; c++) {
      const i = l * colunas + c;
      uv[i * 2] = c / (colunas - 1);
      uv[i * 2 + 1] = 1 - l / (linhas - 1);
      if (l + 1 < linhas && c + 1 < colunas) {
        indices.push(i, i + colunas, i + 1, i + 1, i + colunas, i + colunas + 1);
      }
    }
  }
  geometria.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometria.setIndex(indices);
  geometria.computeVertexNormals();
  // O papel muda de forma o tempo todo: uma área fixa evita que o clique use o tamanho inicial.
  geometria.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 8);

  const textura = (canvas) => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const frente = document.createElement('canvas');
  const verso = document.createElement('canvas');
  desenharVerso(frente);
  desenharVerso(verso);

  return {
    papel,
    geometria,
    frente,
    texFrente: textura(frente),
    texVerso: textura(verso),
    corpo: new RoundedBoxGeometry(3.3, 1.15, 1.2, 5, 0.16),
    fase: 'esperando',
    relogio: 0,
    proximo: null,
    carimbo: null,
  };
}

function cursor(elemento, valor) {
  elemento.style.cursor = valor;
}

function descartar(cena) {
  for (const item of [cena.geometria, cena.texFrente, cena.texVerso, cena.corpo]) item.dispose();
}

function Papel({ ticket, carimbado }) {
  const cena = useMemo(() => criarCena(), []);
  const refCena = useRef(cena);
  const { invalidate, camera, gl } = useThree();
  const impressora = useRef(null);
  const luz = useRef(null);

  useEffect(() => () => descartar(cena), [cena]);

  // Ticket novo: solta o papel atual e imprime outro.
  useEffect(() => {
    let vivo = true;
    carregarFontes().then(() => {
      if (!vivo) return;
      const c = refCena.current;
      c.proximo = ticket;
      c.relogio = 0;
      c.fase = c.fase === 'esperando' ? 'trocando' : 'caindo';
      if (c.fase === 'caindo') {
        largar(c.papel);
        c.papel.solto = true;
      }
      invalidate();
    });
    return () => {
      vivo = false;
    };
  }, [ticket, invalidate]);

  // Chamado enviado: carimba o papel, que balança com a batida.
  useEffect(() => {
    if (!carimbado) return;
    const c = refCena.current;
    c.carimbo = ticket.numero;
    if (c.fase !== 'imprimindo' && c.fase !== 'pronto') return;
    desenharCarimbo(c.frente);
    c.texFrente.needsUpdate = true;
    soprar(c.papel, 0.5, -1.2, 0, -0.09);
    invalidate();
  }, [carimbado, ticket, invalidate]);

  // Arrastar continua valendo fora do papel, por isso escuta a janela.
  useEffect(() => {
    const raio = new THREE.Raycaster();
    const plano = new THREE.Plane(new THREE.Vector3(0, 0, 1), -(FRENTE + 0.35));
    const ponto = new THREE.Vector3();
    let anterior = null;

    const noPlano = (e) => {
      const r = gl.domElement.getBoundingClientRect();
      const tela = new THREE.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -((e.clientY - r.top) / r.height) * 2 + 1,
      );
      raio.setFromCamera(tela, camera);
      return raio.ray.intersectPlane(plano, ponto);
    };
    const aoMover = (e) => {
      const { papel, fase } = refCena.current;
      if (fase === 'esperando' || !noPlano(e)) return;
      if (papel.mao) {
        // A mão não passa por dentro da impressora nem sai da área visível.
        mover(papel, THREE.MathUtils.clamp(ponto.x, -1.5, 1.5), Math.min(ponto.y, TOPO - 1.4), ponto.z);
        invalidate();
      } else if (e.target === gl.domElement) {
        if (anterior) {
          const vx = THREE.MathUtils.clamp(ponto.x - anterior.x, -0.4, 0.4);
          soprar(papel, ponto.x, ponto.y, vx * 0.012, -Math.abs(vx) * 0.03);
          invalidate();
        }
        anterior = { x: ponto.x };
      } else {
        anterior = null;
      }
    };
    const aoSoltar = () => {
      if (!refCena.current.papel.mao) return;
      largar(refCena.current.papel);
      cursor(gl.domElement, '');
      invalidate();
    };
    window.addEventListener('pointermove', aoMover);
    window.addEventListener('pointerup', aoSoltar);
    window.addEventListener('pointercancel', aoSoltar);
    window.addEventListener('blur', aoSoltar);
    return () => {
      window.removeEventListener('pointermove', aoMover);
      window.removeEventListener('pointerup', aoSoltar);
      window.removeEventListener('pointercancel', aoSoltar);
      window.removeEventListener('blur', aoSoltar);
    };
  }, [camera, gl, invalidate]);

  useFrame((_, delta) => {
    const c = refCena.current;
    const { papel } = c;
    if (c.fase === 'esperando') return;
    const dt = Math.min(delta, 1 / 20);
    c.relogio += dt;

    if (c.fase === 'caindo' && c.relogio > SEGUNDOS_CAINDO) c.fase = 'trocando';
    if (c.fase === 'trocando') {
      reiniciar(papel);
      desenharTicket(c.frente, c.proximo);
      if (c.carimbo === c.proximo.numero) desenharCarimbo(c.frente);
      c.texFrente.needsUpdate = true;
      c.fase = 'imprimindo';
      c.relogio = 0;
    }
    if (c.fase === 'imprimindo') {
      // Sai linha por linha, com pequenas pausas, como uma impressora térmica.
      const t = Math.min(1, c.relogio / SEGUNDOS_IMPRIMINDO);
      const passos = 16;
      const n = Math.floor(t * passos);
      const f = Math.min(1, (t * passos - n) / 0.7);
      papel.saida = papel.altura * Math.min(1, (n + f) / passos);
      if (t === 1) c.fase = 'pronto';
    }

    // Enquanto imprime, a impressora treme de leve e a luz pisca.
    const imprimindo = c.fase === 'imprimindo';
    const tremor = imprimindo ? 0.008 : 0;
    impressora.current.position.x = Math.sin(c.relogio * 95) * tremor;
    impressora.current.position.y = TOPO + 0.36 + Math.sin(c.relogio * 71) * tremor;
    luz.current.color.set(imprimindo && Math.sin(c.relogio * 18) > 0 ? '#ffd23f' : '#5df08a');

    const energia = avancar(papel, dt);
    c.geometria.attributes.position.needsUpdate = true;
    c.geometria.computeVertexNormals();
    // Papel parado não gasta bateria: só volta a desenhar quando alguém mexe.
    if (c.fase !== 'pronto' || papel.mao || energia > 0.0004) invalidate();
  });

  const aoSegurar = (e) => {
    if (e.button !== 0) return; // o menu do botão direito pode engolir o "soltar"
    e.stopPropagation();
    segurar(refCena.current.papel, e.point.x, e.point.y, e.point.z);
    cursor(gl.domElement, 'grabbing');
    invalidate();
  };

  return (
    <>
      <mesh
        geometry={cena.geometria}
        frustumCulled={false}
        castShadow
        onPointerDown={aoSegurar}
        onPointerOver={() => {
          if (!refCena.current.papel.mao) cursor(gl.domElement, 'grab');
        }}
        onPointerOut={() => {
          if (!refCena.current.papel.mao) cursor(gl.domElement, '');
        }}
      >
        <meshStandardMaterial map={cena.texFrente} alphaTest={0.5} roughness={0.75} />
      </mesh>
      <mesh geometry={cena.geometria} frustumCulled={false}>
        <meshStandardMaterial map={cena.texVerso} alphaTest={0.5} roughness={0.9} side={THREE.BackSide} />
      </mesh>
      <Impressora corpo={cena.corpo} refGrupo={impressora} refLuz={luz} />
    </>
  );
}

function Impressora({ corpo, refGrupo, refLuz }) {
  return (
    <group ref={refGrupo} position={[0, TOPO + 0.36, 0]}>
      <mesh geometry={corpo} castShadow>
        <meshStandardMaterial color="#1d1d1f" roughness={0.42} metalness={0.15} />
      </mesh>
      {/* Fenda de onde o papel sai e lâmina que cobre a saída */}
      <mesh position={[0, -0.36, 0.605]}>
        <boxGeometry args={[2.6, 0.12, 0.02]} />
        <meshBasicMaterial color="#000" />
      </mesh>
      <mesh position={[0, -0.36, 0.7]} castShadow>
        <boxGeometry args={[2.72, 0.16, 0.05]} />
        <meshStandardMaterial color="#8d9094" roughness={0.3} metalness={0.75} />
      </mesh>
      <mesh position={[1.3, 0.22, 0.605]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.03, 20]} />
        <meshBasicMaterial ref={refLuz} color="#5df08a" />
      </mesh>
    </group>
  );
}

export default function Ticket3D({ ticket, carimbado }) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop="demand"
      shadows="percentage"
      dpr={[1, 2]}
      camera={{ position: [-1.5, 0.35, 11], fov: 30 }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ camera }) => camera.lookAt(0, 0.25, 0.3)}
    >
      <ambientLight intensity={2} />
      <directionalLight
        position={[-3.5, 4.5, 7]}
        intensity={2.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0008}
        shadow-normalBias={0.03}
      />
      <mesh position={[0, 0, -0.62]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <shadowMaterial opacity={0.28} />
      </mesh>
      <Papel ticket={ticket} carimbado={carimbado} />
    </Canvas>
  );
}
