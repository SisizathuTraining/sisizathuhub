import React, { useEffect, useState, useRef } from 'react';
import styled from 'styled-components';

const SphereContainer = styled.div`
  width: 100%;
  max-width: 500px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  
  /* Subtle ambient glow behind the sphere */
  &::before {
    content: '';
    position: absolute;
    width: 60%;
    height: 60%;
    background: radial-gradient(circle, rgba(0, 229, 255, 0.1) 0%, transparent 70%);
    filter: blur(40px);
    z-index: 0;
  }
`;

const IconWrapper = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform, opacity, z-index; /* Hardware acceleration */
  
  img {
    width: clamp(24px, 5vw, 36px);
    height: clamp(24px, 5vw, 36px);
    filter: drop-shadow(0 0 8px rgba(0, 229, 255, 0.8));
    opacity: 0.9;
  }
`;

// Math logic for sphere distribution
const generatePoints = (count) => {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const yRatio = 1 - (i / Math.max(1, count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - yRatio * yRatio);
    const theta = goldenAngle * i;
    const x = radiusAtY * Math.cos(theta);
    const z = radiusAtY * Math.sin(theta);
    points.push({ x, y: yRatio, z });
  }
  return points;
};

export default function TechSphere() {
  const [iconPaths, setIconPaths] = useState([]);
  const requestRef = useRef();
  const iconRefs = useRef([]); // Array to hold references to the DOM nodes
  const rotationRef = useRef(0); // Store rotation without triggering re-renders
  const points = useRef([]);

  useEffect(() => {
    try {
      const context = require.context('../images/svgs', false, /\.svg$/);
      const paths = context.keys().map(context);
      
      // Shuffle the array and pick 20 random icons for performance and visual clarity
      const shuffled = paths.sort(() => 0.5 - Math.random()).slice(0, 20);
      setIconPaths(shuffled);
      points.current = generatePoints(shuffled.length);
    } catch (err) {
      console.error("Could not find SVGs in folder.", err);
    }
  }, []);

  const animate = (time) => {
    // Update rotation directly in the ref (DOES NOT trigger a React re-render)
    rotationRef.current = time * 0.0002;
    
    const radius = window.innerWidth > 768 ? 220 : 150;

    points.current.forEach((point, i) => {
      const rotatedX = point.x * Math.cos(rotationRef.current) - point.z * Math.sin(rotationRef.current);
      const rotatedZ = point.x * Math.sin(rotationRef.current) + point.z * Math.cos(rotationRef.current);

      const perspective = 350 / (350 + rotatedZ * radius);
      const screenX = rotatedX * radius * perspective;
      const screenY = point.y * radius * perspective;

      const scale = Math.max(0.1, perspective);
      const opacity = perspective > 1 ? 1 : 0.1 + perspective * 0.6;
      const zIndex = Math.floor(perspective * 100);

      // Directly manipulate the DOM node for buttery smooth 60fps
      if (iconRefs.current[i]) {
        iconRefs.current[i].style.transform = `translate3d(${screenX}px, ${screenY}px, 0) scale(${scale})`;
        iconRefs.current[i].style.opacity = opacity;
        iconRefs.current[i].style.zIndex = zIndex;
      }
    });

    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (iconPaths.length > 0) {
      requestRef.current = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(requestRef.current);
  }, [iconPaths]);

  if (iconPaths.length === 0) return null;

  return (
    <SphereContainer>
      {iconPaths.map((path, i) => (
        <IconWrapper
          key={i}
          ref={(el) => (iconRefs.current[i] = el)} // Attach ref to each icon
        >
          <img src={path.default || path} alt={`tech-icon-${i}`} />
        </IconWrapper>
      ))}
    </SphereContainer>
  );
}