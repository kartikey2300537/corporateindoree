/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class definition
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      depth: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.depth = Math.random() * 0.8 + 0.2; // 3D depth multiplier
        this.size = Math.random() * 1.5 * this.depth + 0.5;
        this.speedX = (Math.random() * 0.15 - 0.075) * this.depth;
        this.speedY = (Math.random() * -0.2 - 0.05) * this.depth; // Drift upwards slowly
        this.opacity = Math.random() * 0.4 * this.depth + 0.1;
      }

      update(mouseX: number, mouseY: number) {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around borders
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) {
          this.y = height;
          this.x = Math.random() * width;
        }
        if (this.y > height) this.y = 0;

        // Gentle interactive repulsion from mouse cursor
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 120) {
          const force = (120 - distance) / 120;
          this.x += (dx / distance) * force * 1.5 * this.depth;
          this.y += (dy / distance) * force * 1.5 * this.depth;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.closePath();
        c.fill();
      }
    }

    const particles: Particle[] = Array.from({ length: 65 }, () => new Particle());

    let activeMouseX = -1000;
    let activeMouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      activeMouseX = e.clientX;
      activeMouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      activeMouseX = -1000;
      activeMouseY = -1000;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.update(activeMouseX, activeMouseY);
        particle.draw(ctx);
      });
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="particle-canvas"
      className="pointer-events-none fixed inset-0 -z-10 bg-black"
    />
  );
}
