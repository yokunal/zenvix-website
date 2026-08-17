"use client";

import React, { useEffect, useRef } from "react";

export function Background3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX - width / 2) * 0.0006;
      targetMouseY = (e.clientY - height / 2) * 0.0006;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // Diamond sparkle star helper
    function drawDiamondStar(
      context: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      size: number,
      color: string,
      alpha: number
    ) {
      context.save();
      context.globalAlpha = Math.max(0, Math.min(1, alpha));
      context.fillStyle = color;
      context.shadowColor = color;
      context.shadowBlur = size * 1.5;

      const r = size;
      const w = size * 0.16;

      context.beginPath();
      context.moveTo(cx, cy - r);
      context.quadraticCurveTo(cx + w, cy - w, cx + r, cy);
      context.quadraticCurveTo(cx + w, cy + w, cx, cy + r);
      context.quadraticCurveTo(cx - w, cy + w, cx - r, cy);
      context.quadraticCurveTo(cx - w, cy - w, cx, cy - r);
      context.closePath();
      context.fill();

      // Subtle diagonal secondary flare for 8-point luxury twinkle
      const dR = r * 0.4;
      const dW = w * 0.4;
      context.beginPath();
      context.moveTo(cx, cy - dR);
      context.quadraticCurveTo(cx + dW, cy - dW, cx + dR, cy);
      context.quadraticCurveTo(cx + dW, cy + dW, cx, cy + dR);
      context.quadraticCurveTo(cx - dW, cy + dW, cx - dR, cy);
      context.quadraticCurveTo(cx - dW, cy - dW, cx, cy - dR);
      context.closePath();
      context.fill();

      // Bright white central jewel
      context.beginPath();
      context.arc(cx, cy, Math.max(0.8, size * 0.16), 0, Math.PI * 2);
      context.fillStyle = "#FFFFFF";
      context.shadowBlur = size * 0.6;
      context.shadowColor = "#FFFFFF";
      context.fill();

      context.restore();
    }

    // 3D Point Rotation Helper
    function rotatePoint(x: number, y: number, z: number, rx: number, ry: number, rz: number) {
      let y1 = y * Math.cos(rx) - z * Math.sin(rx);
      let z1 = y * Math.sin(rx) + z * Math.cos(rx);
      let x1 = x;

      let x2 = x1 * Math.cos(ry) + z1 * Math.sin(ry);
      let z2 = -x1 * Math.sin(ry) + z1 * Math.cos(ry);
      let y2 = y1;

      let x3 = x2 * Math.cos(rz) - y2 * Math.sin(rz);
      let y3 = x2 * Math.sin(rz) + y2 * Math.cos(rz);
      let z3 = z2;

      return { x: x3, y: y3, z: z3 };
    }

    // 1. Dual Intertwined Cream & Olive 3D Silk Ribbons
    interface Ribbon3D {
      color: string;
      glowColor: string;
      lineWidth: number;
      speed: number;
      waveAmp: number;
      frequency: number;
      baseYOffset: number;
      zOffset: number;
      phase: number;
    }

    const ribbons: Ribbon3D[] = [
      {
        color: "rgba(132, 169, 140, ", // Luminous Olive Green
        glowColor: "#84A98C",
        lineWidth: 2.4,
        speed: 0.008,
        waveAmp: 95,
        frequency: 0.0016,
        baseYOffset: -25,
        zOffset: 0,
        phase: 0,
      },
      {
        color: "rgba(251, 248, 238, ", // Warm Silk Cream
        glowColor: "#FBF8EE",
        lineWidth: 2.0,
        speed: 0.006,
        waveAmp: 115,
        frequency: 0.0013,
        baseYOffset: 35,
        zOffset: 110,
        phase: Math.PI * 0.6,
      },
      {
        color: "rgba(167, 196, 160, ", // Matcha Mint
        glowColor: "#A7C4A0",
        lineWidth: 1.6,
        speed: 0.01,
        waveAmp: 75,
        frequency: 0.002,
        baseYOffset: -65,
        zOffset: -90,
        phase: Math.PI * 1.3,
      },
    ];

    // 2. Elegant 3D Orbital Horizon Ring (Simple yet complex 3D geometry)
    const haloRing = {
      radius: 360,
      tiltX: 0.75,
      tiltY: 0.35,
      tiltZ: 0.2,
      rotSpeedX: 0.003,
      rotSpeedY: 0.005,
      color: "rgba(167, 196, 160, ",
      glowColor: "#A7C4A0",
      lineWidth: 1.5,
      numPoints: 64,
    };

    // 3. Delicate 3D Sparkling Diamond Starfield (Cream & Olive)
    interface Star3D {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      baseRadius: number;
      twinkleSpeed: number;
      twinklePhase: number;
      color: string;
    }

    const stars: Star3D[] = [];
    const numStars = 70;
    const starColors = ["#FBF8EE", "#EDE5D0", "#A7C4A0", "#84A98C", "#FFFFFF"];

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: (Math.random() - 0.5) * width * 1.6,
        y: (Math.random() - 0.5) * height * 1.6,
        z: Math.random() * 800 - 400,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        baseRadius: Math.random() * 2.0 + 0.9,
        twinkleSpeed: Math.random() * 2.0 + 1.0,
        twinklePhase: Math.random() * Math.PI * 2,
        color: starColors[Math.floor(Math.random() * starColors.length)],
      });
    }

    let time = 0;
    const fov = 520;

    const render = () => {
      time += 0.015;

      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height * 0.42;

      // ==========================================
      // LAYER 1: 3D Sparkling Diamond Starfield
      // ==========================================
      stars.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;

        if (s.x < -width) s.x = width;
        if (s.x > width) s.x = -width;
        if (s.y < -height) s.y = height;
        if (s.y > height) s.y = -height;

        const depth = s.z + fov + 200;
        if (depth > 20) {
          const scale = fov / depth;
          const px = cx + (s.x + mouseX * 80) * scale;
          const py = cy + (s.y + mouseY * 80) * scale;

          const twinkle = (Math.sin(time * s.twinkleSpeed + s.twinklePhase) + 1) * 0.5;
          const alpha = Math.max(0.15, Math.min(0.95, (twinkle * 0.7 + 0.3) * (depth / 700)));
          const starSize = (s.baseRadius * 3.2 + twinkle * 2.5) * scale;

          drawDiamondStar(ctx, px, py, starSize, s.color, alpha);
        }
      });

      // ==========================================
      // LAYER 2: 3D Orbital Horizon Halo Ring
      // ==========================================
      const rx = haloRing.tiltX + time * haloRing.rotSpeedX + mouseY * 1.1;
      const ry = haloRing.tiltY + time * haloRing.rotSpeedY + mouseX * 1.1;
      const rz = haloRing.tiltZ;

      const ringPoints: Array<{ px: number; py: number; scale: number; alpha: number; z: number }> = [];

      for (let i = 0; i <= haloRing.numPoints; i++) {
        const angle = (i / haloRing.numPoints) * Math.PI * 2;
        const px0 = Math.cos(angle) * haloRing.radius;
        const py0 = Math.sin(angle) * haloRing.radius;
        const pz0 = Math.sin(angle * 2 + time) * 18;

        const p = rotatePoint(px0, py0, pz0, rx, ry, rz);

        const depth = p.z + fov + 200;
        if (depth > 20) {
          const scale = fov / depth;
          const px = cx + p.x * scale;
          const py = cy + p.y * scale;
          const alpha = Math.max(0.1, Math.min(0.65, (p.z + 300) / 500));
          ringPoints.push({ px, py, scale, alpha, z: p.z });
        }
      }

      if (ringPoints.length > 2) {
        ctx.beginPath();
        ctx.lineWidth = haloRing.lineWidth;
        ctx.strokeStyle = `${haloRing.color}0.4)`;
        ctx.shadowBlur = 16;
        ctx.shadowColor = haloRing.glowColor;

        ctx.moveTo(ringPoints[0].px, ringPoints[0].py);
        for (let i = 1; i < ringPoints.length; i++) {
          ctx.lineTo(ringPoints[i].px, ringPoints[i].py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Diamond sparkles along ring
        for (let i = 0; i < ringPoints.length; i += 8) {
          const pt = ringPoints[i];
          drawDiamondStar(ctx, pt.px, pt.py, 8 * pt.scale, haloRing.glowColor, pt.alpha * 1.2);
        }
      }

      // ==========================================
      // LAYER 3: 3D Fluid Silk Light Ribbons (Cream & Olive)
      // ==========================================
      const segments = 45;

      ribbons.forEach((ribbon) => {
        const points: Array<{ px: number; py: number; scale: number; alpha: number }> = [];

        for (let i = 0; i <= segments; i++) {
          const u = (i / segments) * 2 - 1;
          const x = u * (width * 0.72);

          const wave1 = Math.sin(time * 1.5 + x * ribbon.frequency + ribbon.phase) * ribbon.waveAmp;
          const wave2 = Math.cos(time * 0.8 + x * (ribbon.frequency * 0.6)) * (ribbon.waveAmp * 0.4);
          const y = ribbon.baseYOffset + wave1 + wave2 + (mouseY * 120);

          const zWave = Math.sin(time * 1.2 + x * 0.001) * 60;
          const z = ribbon.zOffset + zWave + (mouseX * 100);

          const depth = z + fov + 200;
          if (depth > 20) {
            const scale = fov / depth;
            const px = cx + x * scale;
            const py = cy + y * scale;
            const alpha = Math.max(0.12, Math.min(0.85, (depth / 650)));
            points.push({ px, py, scale, alpha });
          }
        }

        if (points.length > 2) {
          ctx.beginPath();
          ctx.lineWidth = ribbon.lineWidth;
          ctx.strokeStyle = `${ribbon.color}0.75)`;
          ctx.shadowBlur = 22;
          ctx.shadowColor = ribbon.glowColor;

          ctx.moveTo(points[0].px, points[0].py);
          for (let i = 1; i < points.length - 1; i++) {
            const xc = (points[i].px + points[i + 1].px) / 2;
            const yc = (points[i].py + points[i + 1].py) / 2;
            ctx.quadraticCurveTo(points[i].px, points[i].py, xc, yc);
          }
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Sparkling Diamond Beacons along the ribbon
          for (let i = 5; i < points.length - 4; i += 8) {
            const pt = points[i];
            drawDiamondStar(ctx, pt.px, pt.py, 8.5 * pt.scale, ribbon.glowColor, pt.alpha * 1.2);
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-90 transition-opacity duration-1000"
      />

      {/* Atmospheric Cream & Olive Stage Spotlights */}
      <div 
        className="absolute top-[18%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[650px] bg-gradient-to-b from-[#84A98C]/[0.12] via-[#FBF8EE]/[0.05] to-transparent blur-[170px] rounded-full pointer-events-none" 
      />
      <div 
        className="absolute top-[68%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[#52796F]/[0.08] blur-[190px] rounded-full pointer-events-none" 
      />
    </div>
  );
}
