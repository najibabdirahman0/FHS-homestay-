import { useEffect, useRef } from 'react';

interface Logo3DProps {
  className?: string;
}

/**
 * 3D extruded matte-silver architectural "FHS" monogram + floating metallic chrome sphere above,
 * sculpted and shaded directly after Fame Estate's 3D footer emblem.
 */
export function Logo3D({ className = '' }: Logo3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 640;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0;
    let rafId = 0;

    // Normalized architectural serif-less geometric "F", "H", "S" path centered at (0, 0)
    // Bounding box: x in [-168, +168], y in [-78, +78], uniform 24-unit stroke thickness
    const traceFHS = () => {
      ctx.beginPath();

      // F: x [-168 .. -68], y [-78 .. +78]
      ctx.moveTo(-168, -78);
      ctx.lineTo(-68, -78);
      ctx.lineTo(-68, -54);
      ctx.lineTo(-144, -54);
      ctx.lineTo(-144, -12);
      ctx.lineTo(-82, -12);
      ctx.lineTo(-82, 12);
      ctx.lineTo(-144, 12);
      ctx.lineTo(-144, 78);
      ctx.lineTo(-168, 78);
      ctx.closePath();

      // H: x [-50 .. +50], y [-78 .. +78]
      ctx.moveTo(-50, -78);
      ctx.lineTo(-26, -78);
      ctx.lineTo(-26, -12);
      ctx.lineTo(26, -12);
      ctx.lineTo(26, -78);
      ctx.lineTo(50, -78);
      ctx.lineTo(50, 78);
      ctx.lineTo(26, 78);
      ctx.lineTo(26, 12);
      ctx.lineTo(-26, 12);
      ctx.lineTo(-26, 78);
      ctx.lineTo(-50, 78);
      ctx.closePath();

      // S: x [+68 .. +168], y [-78 .. +78] with sculpted architectural corner chamfers
      ctx.moveTo(168, -78);
      ctx.lineTo(82, -78);
      ctx.lineTo(68, -64);
      ctx.lineTo(68, -2);
      ctx.lineTo(82, 12);
      ctx.lineTo(144, 12);
      ctx.lineTo(144, 54);
      ctx.lineTo(68, 54);
      ctx.lineTo(68, 78);
      ctx.lineTo(154, 78);
      ctx.lineTo(168, 64);
      ctx.lineTo(168, 2);
      ctx.lineTo(154, -12);
      ctx.lineTo(92, -12);
      ctx.lineTo(92, -54);
      ctx.lineTo(168, -54);
      ctx.closePath();
    };

    const drawExtrudedFHS = (angleY: number, tiltX: number) => {
      const cx = size / 2;
      const cy = size * 0.60;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const scaleX = Math.max(0.32, Math.abs(cosY));
      const depthSteps = 26;
      const extrudeX = -sinY * 32;
      const extrudeY = tiltX * 12 + 10;

      // 1. Floating glossy chrome sphere directly centered above the FHS emblem
      const sphereX = cx + sinY * 12;
      const sphereY = size * 0.14 + tiltX * 6;
      const sphereR = 32;

      const sphereGrad = ctx.createRadialGradient(
        sphereX - 3,
        sphereY - 3,
        3,
        sphereX,
        sphereY,
        sphereR
      );
      sphereGrad.addColorStop(0, '#444444');
      sphereGrad.addColorStop(0.38, '#5f5f5f');
      sphereGrad.addColorStop(0.68, '#dcdcdc');
      sphereGrad.addColorStop(0.88, '#ffffff');
      sphereGrad.addColorStop(1, '#c4c4c4');

      ctx.save();
      ctx.beginPath();
      ctx.arc(sphereX, sphereY, sphereR, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();

      // 2. 3D Extruded Brushed Metallic Depth Walls (larger 1.54x scale filling canvas edge-to-edge)
      const baseScale = 1.54;
      for (let i = depthSteps; i >= 1; i--) {
        const ratio = i / depthSteps;
        ctx.save();
        ctx.translate(cx + extrudeX * ratio, cy + extrudeY * ratio);
        ctx.scale(scaleX * baseScale, baseScale);
        ctx.transform(1, sinY * 0.08, 0, 1, 0, 0);

        traceFHS();
        const shade = Math.round(98 + (1 - ratio) * 108);
        ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
        ctx.fill();

        if (i === depthSteps) {
          ctx.strokeStyle = 'rgba(65, 65, 65, 0.72)';
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Front Matte Off-White / Brushed Chrome Face with crisp bevel rim
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scaleX * baseScale, baseScale);
      ctx.transform(1, sinY * 0.08, 0, 1, 0, 0);

      traceFHS();
      const faceGrad = ctx.createLinearGradient(-170, -80, 170, 80);
      faceGrad.addColorStop(0, '#f7f7f7');
      faceGrad.addColorStop(0.45, '#ebebeb');
      faceGrad.addColorStop(1, '#dadada');
      ctx.fillStyle = faceGrad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      const angleY = Math.sin(t) * 0.44 - 0.16;
      const tiltX = Math.cos(t * 0.72) * 0.24;
      drawExtrudedFHS(angleY, tiltX);

      if (!prefersReduced) {
        t += 0.015;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
      aria-label="FHS Homestay 3D FHS sculptural chrome emblem"
    />
  );
}
