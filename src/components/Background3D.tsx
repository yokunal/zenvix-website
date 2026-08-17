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

    // Clean, Elegant 3D Fluid Silk Waves (3 Floating Light Ribbons)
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
        color: "rgba(245, 158, 11, ",
        glowColor: "#F59E0B",
        lineWidth: 2.5,
        speed: 0.008,
        waveAmp: 90,
        frequency: 0.0018,
        baseYOffset: -20,
        zOffset: 0,
        phase: 0,
      },
      {
        color: "rgba(229, 197, 144, ",
        glowColor: "#E5C590",
        lineWidth: 2.0,
        speed: 0.006,
        waveAmp: 110,
        frequency: 0.0014,
        baseYOffset: 40,
        zOffset: 120,
        phase: Math.PI * 0.5,
      },
      {
        color: "rgba(253, 230, 138, ",
        glowColor: "#FDE68A",
        lineWidth: 1.6,
        speed: 0.01,
        waveAmp: 75,
        frequency: 0.0022,
        baseYOffset: -70,
        zOffset: -80,
        phase: Math.PI * 1.2,
      },
    ];

    // Delicate 3D Sparkling Diamond Starfield (Clean & uncluttered)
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
    const numStars = 65; // Clean, tasteful density
    const starColors = ["#E5C590", "#F59E0B", "#FDE68A", "#FFFFFF"];

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: (Math.random() - 0.5) * width * 1.6,
        y: (Math.random() - 0.5) * height * 1.6,
        z: Math.random() * 800 - 400,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        baseRadius: Math.random() * 2.0 + 1.0,
        twinkleSpeed: Math.random() * 2.0 + 1.0,
        twinklePhase: Math.random() * Math.PI * 2,
        color: starColors[Math.floor(Math.random() * starColors.length)],
      });
    }

    let time = 0;
    const fov = 500;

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
          const starSize = (s.baseRadius * 3 + twinkle * 2.5) * scale;

          drawDiamondStar(ctx, px, py, starSize, s.color, alpha);
        }
      });

      // ==========================================
      // LAYER 2: 3D Fluid Silk Light Ribbons
      // ==========================================
      const segments = 45;

      ribbons.forEach((ribbon) => {
        const points: Array<{ px: number; py: number; scale: number; alpha: number }> = [];

        for (let i = 0; i <= segments; i++) {
          const u = (i / segments) * 2 - 1; // -1 to 1 across screen width
          const x = u * (width * 0.7);

          // Harmonic multi-frequency 3D wave equation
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
            const alpha = Math.max(0.1, Math.min(0.85, (depth / 650)));
            points.push({ px, py, scale, alpha });
          }
        }

        if (points.length > 2) {
          // Smooth Bezier Curve Path
          ctx.beginPath();
          ctx.lineWidth = ribbon.lineWidth;
          ctx.strokeStyle = `${ribbon.color}0.7)`;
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

          // Sparkling Diamond Beacons placed periodically along the fluid wave
          for (let i = 4; i < points.length - 3; i += 7) {
            const pt = points[i];
            const beaconSize = 8 * pt.scale;
            drawDiamondStar(ctx, pt.px, pt.py, beaconSize, ribbon.glowColor, pt.alpha * 1.1);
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

      {/* Atmospheric Stage Atmosphere & Keynote Lighting */}
      <div 
        className="absolute top-[18%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[650px] bg-gradient-to-b from-[#F59E0B]/[0.12] via-[#E5C590]/[0.06] to-transparent blur-[170px] rounded-full pointer-events-none" 
      />
      <div 
        className="absolute top-[68%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[#D97706]/[0.05] blur-[190px] rounded-full pointer-events-none" 
      />
    </div>
  );
}
