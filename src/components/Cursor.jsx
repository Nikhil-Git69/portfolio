import { useEffect, useRef, useState } from 'react';
import './Cursor.css';

export default function Cursor() {
  const cursorDotRef = useRef(null);
  const cursorGlowRef = useRef(null);
  const requestRef = useRef();

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const glowPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice || window.innerWidth <= 768) return;

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${e.clientX}px`;
        cursorDotRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice || window.innerWidth <= 768) return;

    const animateGlow = () => {
      const glowSpeed = 0.15;
      glowPos.current.x += (mousePos.x - glowPos.current.x) * glowSpeed;
      glowPos.current.y += (mousePos.y - glowPos.current.y) * glowSpeed;
      
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.left = `${glowPos.current.x}px`;
        cursorGlowRef.current.style.top = `${glowPos.current.y}px`;
      }
      
      requestRef.current = requestAnimationFrame(animateGlow);
    };

    requestRef.current = requestAnimationFrame(animateGlow);
    
    return () => cancelAnimationFrame(requestRef.current);
  }, [mousePos]);

  useEffect(() => {
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .glass-card');
    
    const handleMouseEnter = () => {
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = 'translate(-50%, -50%) scale(2)';
        cursorDotRef.current.style.backgroundColor = 'transparent';
        cursorDotRef.current.style.border = '1px solid var(--primary-color)';
      }
    };
    
    const handleMouseLeave = () => {
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorDotRef.current.style.backgroundColor = 'var(--primary-color)';
        cursorDotRef.current.style.border = 'none';
      }
    };

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  });

  if (window.innerWidth <= 768) return null;

  return (
    <>
      <div className="cursor-glow" ref={cursorGlowRef}></div>
      <div className="cursor-dot" ref={cursorDotRef}></div>
    </>
  );
}
