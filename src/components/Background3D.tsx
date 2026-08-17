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
      targetMouseX = (e.clientX - width / 2) * 0.0008;
      targetMouseY = (e.clientY - height / 2) * 0.0008;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // Helper: Draw authentic diamond sparkle star (no plus signs!)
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
      context.shadowBlur = size * 1.2;

      // 4-pointed curved astroid diamond star
      const r = size;
      const w = size * 0.18; // pinched waist

      context.beginPath();
      context.moveTo(cx, cy - r);
      context.quadraticCurveTo(cx + w, cy - w, cx + r, cy);
      context.quadraticCurveTo(cx + w, cy + w, cx, cy + r);
      context.quadraticCurveTo(cx - w, cy + w, cx - r, cy);
      context.quadraticCurveTo(cx - w, cy - w, cx, cy - r);
      context.closePath();
      context.fill();

      // Subtle diagonal 4-pointed secondary rays for an 8-point celestial sparkle
      const dR = r * 0.42;
      const dW = w * 0.45;
      context.beginPath();
      context.moveTo(cx, cy - dR);
      context.quadraticCurveTo(cx + dW, cy - dW, cx + dR, cy);
      context.quadraticCurveTo(cx + dW, cy + dW, cx, cy + dR);
      context.quadraticCurveTo(cx - dW, cy + dW, cx - dR, cy);
      context.quadraticCurveTo(cx - dW, cy - dW, cx, cy - dR);
      context.closePath();
      context.fill();

      // Bright white central jewel core
      context.beginPath();
      context.arc(cx, cy, Math.max(0.8, size * 0.18), 0, Math.PI * 2);
      context.fillStyle = "#FFFFFF";
      context.shadowBlur = size * 0.5;
      context.shadowColor = "#FFFFFF";
      context.fill();

      context.restore();
    }

    // 1. High-Contrast 3D Gyroscopic Orbital Rings
    interface OrbitalRing {
      radius: number;
      tiltX: number;
      tiltY: number;
      tiltZ: number;
      rotSpeedX: number;
      rotSpeedY: number;
      rotSpeedZ: number;
      color: string;
      glowColor: string;
      lineWidth: number;
      numPoints: number;
    }

    const rings: OrbitalRing[] = [
      {
        radius: 340,
        tiltX: 0.85,
        tiltY: 0.35,
        tiltZ: 0.25,
        rotSpeedX: 0.003,
        rotSpeedY: 0.006,
        rotSpeedZ: 0.002,
        color: "rgba(245, 158, 11, ",
        glowColor: "#F59E0B",
        lineWidth: 2.2,
        numPoints: 72,
      },
      {
        radius: 260,
        tiltX: -0.65,
        tiltY: 0.75,
        tiltZ: -0.45,
        rotSpeedX: -0.004,
        rotSpeedY: 0.005,
        rotSpeedZ: 0.003,
        color: "rgba(229, 197, 144, ",
        glowColor: "#E5C590",
        lineWidth: 1.8,
        numPoints: 64,
      },
      {
        radius: 180,
        tiltX: 0.45,
        tiltY: -0.95,
        tiltZ: 0.65,
        rotSpeedX: 0.006,
        rotSpeedY: -0.004,
        rotSpeedZ: 0.005,
        color: "rgba(253, 230, 138, ",
        glowColor: "#FDE68A",
        lineWidth: 1.5,
        numPoints: 52,
      },
      {
        radius: 430,
        tiltX: 1.15,
        tiltY: -0.25,
        tiltZ: 0.55,
        rotSpeedX: 0.002,
        rotSpeedY: 0.003,
        rotSpeedZ: -0.002,
        color: "rgba(217, 119, 6, ",
        glowColor: "#D97706",
        lineWidth: 1.4,
        numPoints: 80,
      },
    ];

    // 2. 3D Spatial Topographic Wave Grid
    const gridCols = 26;
    const gridRows = 18;
    const gridSpacing = 65;

    // 3. Rich 3D Twinkling Starfield & Golden Constellations
    interface Star3D {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      baseRadius: number;
      twinkleSpeed: number;
      twinklePhase: number;
      color: string;
      isSparkleStar: boolean;
    }

    const stars: Star3D[] = [];
    const numStars = 130;

    for (let i = 0; i < numStars; i++) {
      const colors = ["#E5C590", "#F59E0B", "#FDE68A", "#FFFFFF", "#D97706"];
      stars.push({
        x: (Math.random() - 0.5) * width * 1.8,
        y: (Math.random() - 0.5) * height * 1.8,
        z: Math.random() * 1000 - 500,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: (Math.random() - 0.5) * 0.15,
        baseRadius: Math.random() * 2.2 + 0.8,
        twinkleSpeed: Math.random() * 2.5 + 1.2,
        twinklePhase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        isSparkleStar: Math.random() > 0.65, // ~35% of stars are diamond sparkle stars
      });
    }

    let time = 0;
    const fov = 550;

    // 3D Rotation helper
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

    const render = () => {
      time += 0.015;

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height * 0.38;

      // ==========================================
      // LAYER 1: 3D Twinkling Starfield
      // ==========================================
      const projectedStars: Array<{ px: number; py: number; scale: number; alpha: number; star: Star3D }> = [];

      stars.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.z += s.vz;

        if (s.x < -width) s.x = width;
        if (s.x > width) s.x = -width;
        if (s.y < -height) s.y = height;
        if (s.y > height) s.y = -height;
        if (s.z < -500) s.z = 500;
        if (s.z > 500) s.z = -500;

        const depth = s.z + fov + 300;
        if (depth > 20) {
          const scale = fov / depth;
          const px = cx + (s.x + mouseX * 100) * scale;
          const py = cy + (s.y + mouseY * 100) * scale;

          // Twinkle formula
          const twinkle = (Math.sin(time * s.twinkleSpeed + s.twinklePhase) + 1) * 0.5;
          const alpha = Math.max(0.2, Math.min(0.95, (twinkle * 0.7 + 0.3) * (depth / 800)));

          projectedStars.push({ px, py, scale, alpha, star: s });

          if (s.isSparkleStar && scale > 0.75) {
            // Draw authentic diamond sparkle star
            const starSize = (s.baseRadius * 4 + twinkle * 3.5) * scale;
            drawDiamondStar(ctx, px, py, starSize, s.color, alpha);
          } else {
            // Soft round star node
            ctx.beginPath();
            ctx.arc(px, py, s.baseRadius * scale * (0.8 + twinkle * 0.4), 0, Math.PI * 2);
            ctx.fillStyle = s.color;
            ctx.globalAlpha = alpha;
            ctx.shadowBlur = 10 * scale;
            ctx.shadowColor = s.color;
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.globalAlpha = 1.0;
          }
        }
      });

      // Subtle constellation vector threads between close stars
      ctx.lineWidth = 0.5;
      for (let i = 0; i < projectedStars.length; i++) {
        for (let j = i + 1; j < projectedStars.length; j++) {
          const dx = projectedStars[i].px - projectedStars[j].px;
          const dy = projectedStars[i].py - projectedStars[j].py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 90) {
            const lineAlpha = (1 - dist / 90) * 0.22 * projectedStars[i].alpha * projectedStars[j].alpha;
            ctx.strokeStyle = `rgba(229, 197, 144, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(projectedStars[i].px, projectedStars[i].py);
            ctx.lineTo(projectedStars[j].px, projectedStars[j].py);
            ctx.stroke();
          }
        }
      }

      // ==========================================
      // LAYER 2: 3D Perspective Wave Grid Floor
      // ==========================================
      const gridOriginZ = 160;
      const gridStartY = 160;

      for (let r = 0; r < gridRows; r++) {
        const rowPoints: Array<{ px: number; py: number; alpha: number; scale: number }> = [];

        for (let c = 0; c < gridCols; c++) {
          const gx = (c - gridCols / 2) * gridSpacing;
          const gz = (r - 2) * gridSpacing + gridOriginZ;
          const wave = Math.sin(time * 1.6 + c * 0.32 + r * 0.45) * 32 + Math.cos(time * 0.9 + c * 0.22) * 20;
          const gy = gridStartY + (r * 18) + wave;

          const p = rotatePoint(gx, gy, gz, 0.42 + mouseY * 0.55, mouseX * 0.85, 0);

          const depth = p.z + fov + 200;
          if (depth > 20) {
            const scale = fov / depth;
            const px = cx + p.x * scale;
            const py = cy + p.y * scale;
            const alpha = Math.max(0.04, Math.min(0.45, (gridRows - r) / gridRows * 0.55));
            rowPoints.push({ px, py, alpha, scale });
          }
        }

        if (rowPoints.length > 1) {
          ctx.beginPath();
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = `rgba(245, 158, 11, ${rowPoints[0].alpha})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = "rgba(245, 158, 11, 0.35)";

          ctx.moveTo(rowPoints[0].px, rowPoints[0].py);
          for (let i = 1; i < rowPoints.length; i++) {
            ctx.lineTo(rowPoints[i].px, rowPoints[i].py);
          }
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Glowing intersection nodes on wave floor
          if (r % 2 === 0) {
            for (let i = 0; i < rowPoints.length; i += 2) {
              const pt = rowPoints[i];
              ctx.beginPath();
              ctx.arc(pt.px, pt.py, 1.8 * pt.scale, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(253, 230, 138, ${pt.alpha * 1.6})`;
              ctx.fill();
            }
          }
        }
      }

      // ==========================================
      // LAYER 3: High-Contrast 3D Gyroscopic Rings
      // ==========================================
      rings.forEach((ring) => {
        const rx = ring.tiltX + time * ring.rotSpeedX + mouseY * 1.2;
        const ry = ring.tiltY + time * ring.rotSpeedY + mouseX * 1.2;
        const rz = ring.tiltZ + time * ring.rotSpeedZ;

        const projected: Array<{ px: number; py: number; scale: number; alpha: number; z: number }> = [];

        for (let i = 0; i <= ring.numPoints; i++) {
          const angle = (i / ring.numPoints) * Math.PI * 2;
          const px0 = Math.cos(angle) * ring.radius;
          const py0 = Math.sin(angle) * ring.radius;
          const pz0 = Math.sin(angle * 2 + time * 1.2) * 24;

          const p = rotatePoint(px0, py0, pz0, rx, ry, rz);

          const depth = p.z + fov + 200;
          if (depth > 20) {
            const scale = fov / depth;
            const px = cx + p.x * scale;
            const py = cy + p.y * scale;
            const alpha = Math.max(0.15, Math.min(0.85, (p.z + 350) / 550));
            projected.push({ px, py, scale, alpha, z: p.z });
          }
        }

        if (projected.length > 2) {
          // Strong luminous ring stroke
          ctx.beginPath();
          ctx.lineWidth = ring.lineWidth;
          ctx.strokeStyle = `${ring.color}0.65)`;
          ctx.shadowBlur = 18;
          ctx.shadowColor = ring.glowColor;

          ctx.moveTo(projected[0].px, projected[0].py);
          for (let i = 1; i < projected.length; i++) {
            ctx.lineTo(projected[i].px, projected[i].py);
          }
          ctx.closePath();
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Glowing Diamond Stars & Solar Beacons along Ring (NO PLUS SIGNS!)
          for (let i = 0; i < projected.length; i += 6) {
            const node = projected[i];

            if (i % 12 === 0) {
              // Draw authentic sparkling diamond star on the circle
              const starSize = 10 * node.scale;
              drawDiamondStar(ctx, node.px, node.py, starSize, ring.glowColor, node.alpha * 1.2);
            } else {
              // Outer soft aura node
              ctx.beginPath();
              ctx.arc(node.px, node.py, 3.5 * node.scale, 0, Math.PI * 2);
              ctx.fillStyle = `${ring.color}${node.alpha * 0.4})`;
              ctx.fill();

              // Inner solid luminous core
              ctx.beginPath();
              ctx.arc(node.px, node.py, 2.0 * node.scale, 0, Math.PI * 2);
              ctx.fillStyle = `${ring.color}${node.alpha * 1.5})`;
              ctx.shadowBlur = 10;
              ctx.shadowColor = ring.glowColor;
              ctx.fill();
              ctx.shadowBlur = 0;
            }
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
        className="absolute inset-0 w-full h-full opacity-95 transition-opacity duration-1000"
      />

      {/* Rich Desert Titanium Stage Atmosphere & Keynote Spotlights */}
      <div 
        className="absolute top-[15%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[650px] bg-gradient-to-b from-[#F59E0B]/[0.14] via-[#E5C590]/[0.08] to-transparent blur-[160px] rounded-full pointer-events-none" 
      />
      <div 
        className="absolute top-[65%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[#D97706]/[0.07] blur-[180px] rounded-full pointer-events-none" 
      />
    </div>
  );
}
