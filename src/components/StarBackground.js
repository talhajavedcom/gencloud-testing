"use client";

import React, { useRef, useEffect } from "react";

const PARTICLE_COUNT = 800;

function randomColor() {
  return {
    r: Math.floor(200 + Math.random() * 55),
    g: Math.floor(200 + Math.random() * 55),
    b: Math.floor(220 + Math.random() * 35),
  };
}

class Particle {
  constructor(canvas, x = null, y = null) {
    this.canvas = canvas;
    this.x = x !== null ? x : Math.random() * canvas.width;
    this.y = y !== null ? y : Math.random() * canvas.height;
    this.z = Math.random() * 1000;
    this.size = Math.random() * 0.4 + 0.1;
    this.baseSize = this.size;
    this.vx = (Math.random() - 0.5) * 0.05;
    this.vy = (Math.random() - 0.5) * 0.05;
    this.vz = (Math.random() - 0.5) * 0.1;
    this.opacity = 0.8 + Math.random() * 0.2;
    this.baseOpacity = this.opacity;
    this.twinkle = Math.random() * Math.PI * 2;
    this.twinkleSpeed = Math.random() * 0.001 + 0.0005;
    this.color = randomColor();
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.z += this.vz;

    if (this.x < -10) this.x = this.canvas.width + 10;
    if (this.x > this.canvas.width + 10) this.x = -10;
    if (this.y < -10) this.y = this.canvas.height + 10;
    if (this.y > this.canvas.height + 10) this.y = -10;
    if (this.z < 0) this.z = 1000;
    if (this.z > 1000) this.z = 0;

    this.twinkle += this.twinkleSpeed;
    this.size = this.baseSize * (0.8 + Math.sin(this.twinkle) * 0.2);
    this.opacity = this.baseOpacity * (0.7 + Math.sin(this.twinkle * 1.2) * 0.3);
  }

  draw(ctx) {
    const scale = 1000 / (1000 - this.z);
    const x2d = (this.x - this.canvas.width / 2) * scale + this.canvas.width / 2;
    const y2d = (this.y - this.canvas.height / 2) * scale + this.canvas.height / 2;
    const size2d = this.size * scale;

    if (
      x2d >= -50 &&
      x2d <= this.canvas.width + 50 &&
      y2d >= -50 &&
      y2d <= this.canvas.height + 50
    ) {
      ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`;
      ctx.beginPath();
      ctx.arc(x2d, y2d, size2d, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

const StarBackground = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  // Resize canvas
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    resizeCanvas();

    // Create particles
    particlesRef.current = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particlesRef.current.push(new Particle(canvas));
    }

    // Animation loop
    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Mouse interaction
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      particlesRef.current.forEach((particle) => {
        const dx = mouse.current.x - particle.x;
        const dy = mouse.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 100) {
          particle.vx += dx * 0.000001;
          particle.vy += dy * 0.000001;
        }
      });
    };

    const handleClick = (e) => {
      const clickX = e.clientX;
      const clickY = e.clientY;
      for (let i = 0; i < 20; i++) {
        const burstParticle = new Particle(canvas, clickX + (Math.random() - 0.5) * 50, clickY + (Math.random() - 0.5) * 50);
        burstParticle.size = Math.random() * 1.5 + 0.5;
        burstParticle.baseSize = burstParticle.size;
        burstParticle.opacity = 1;
        burstParticle.color = { r: 255, g: 255, b: 255 };
        particlesRef.current.push(burstParticle);
        setTimeout(() => {
          const index = particlesRef.current.indexOf(burstParticle);
          if (index > -1) {
            particlesRef.current.splice(index, 1);
          }
        }, 2000);
      }
    };

    window.addEventListener("resize", resizeCanvas);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("click", handleClick);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resizeCanvas);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "auto",
        background: "#0a0a0a",
      }}
      id="star-bg-canvas"
    />
  );
};

export default StarBackground; 