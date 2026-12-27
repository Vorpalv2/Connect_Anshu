import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function ReverseSnap() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isAssembled, setIsAssembled] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Wait for the custom font to load before pixel sampling
    document.fonts.ready.then(() => {
      const text = "Anshu Anand";

      // Set canvas render resolution
      canvas.width = 160;
      canvas.height = 40;

      ctx.font = "30px var(--font-caveat), cursive";
      ctx.fillStyle = "black";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Draw temporary text to sample pixels
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;

      interface DustParticle {
        targetX: number;
        targetY: number;
        x: number;
        y: number;
        size: number;
        alpha: number;
        delay: number;
        easeSpeed: number;
      }

      const particles: DustParticle[] = [];
      const densityStep = 2; // Lower number = more particles (higher density)

      for (let y = 0; y < canvas.height; y += densityStep) {
        for (let x = 0; x < canvas.width; x += densityStep) {
          const alphaIndex = (y * canvas.width + x) * 4 + 3;

          // Sample solid pixels from the text
          if (pixels[alphaIndex] > 128) {
            // Scatter angle simulating Thanos snap ash drifting up and to the right
            const angle = (Math.random() * 0.4 - 0.2) + Math.PI * 0.25;
            const distance = 60 + Math.random() * 120; // How far particles start away

            particles.push({
              targetX: x,
              targetY: y,
              // Start floating out in space as dust
              x: x + Math.cos(angle) * distance,
              y: y - Math.sin(angle) * distance,
              size: Math.random() * 1.6 + 0.8, // Micro ash particle size
              alpha: 0,
              delay: Math.random() * 35, // Stagger particle start times
              easeSpeed: 0.035 + Math.random() * 0.025,
            });
          }
        }
      }

      let frameCount = 0;
      let animId: number;

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let activeParticles = 0;

        particles.forEach((p) => {
          if (frameCount > p.delay) {
            // Pull dust particle toward target text coordinate
            p.x += (p.targetX - p.x) * p.easeSpeed;
            p.y += (p.targetY - p.y) * p.easeSpeed;
            p.alpha = Math.min(1, p.alpha + 0.06);

            ctx.fillStyle = `rgba(0, 0, 0, ${p.alpha})`;
            ctx.fillRect(p.x, p.y, p.size, p.size);

            const distanceToTarget = Math.hypot(p.targetX - p.x, p.targetY - p.y);
            if (distanceToTarget > 0.8) activeParticles++;
          } else {
            activeParticles++;
          }
        });

        frameCount++;

        if (activeParticles > 0 && frameCount < 160) {
          animId = requestAnimationFrame(animate);
        } else {
          // Switch over to real Framer Motion HTML element once assembly completes
          setIsAssembled(true);
        }
      };

      animate();

      return () => cancelAnimationFrame(animId);
    });
  }, []);

  // When assembly finishes, seamlessly swap to your interactive Framer Motion div
  if (isAssembled) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="text-3xl md:text-4xl text-black tracking-tight select-none transition-transform hover:scale-105"
        style={{ fontFamily: "var(--font-caveat), cursive" }}
      >
        Anshu Anand
      </motion.div>
    );
  }

  return <canvas ref={canvasRef} className="select-none pointer-events-none" />;
}
