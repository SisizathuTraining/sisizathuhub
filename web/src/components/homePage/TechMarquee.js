import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const MarqueeWrapper = styled.section`
  width: 100%;
  padding: 4rem 0;
  background: rgba(3, 7, 18, 0.3);
  border-top: 1px solid rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;

  /* Edge fading masks for that high-end feel */
  &::before, &::after {
    content: '';
    position: absolute;
    top: 0;
    width: 20%;
    height: 100%;
    z-index: 2;
    pointer-events: none;
  }
  &::before {
    left: 0;
    background: linear-gradient(to right, var(--black-1), transparent);
  }
  &::after {
    right: 0;
    background: linear-gradient(to left, var(--black-1), transparent);
  }

  .marquee-track {
    display: flex;
    width: fit-content;
    animation: ${scroll} 60s linear infinite; /* Slower for massive icon sets */
    gap: 6rem;
    padding-left: 6rem;
    align-items: center;

    &:hover {
      animation-play-state: paused;
    }
  }

  .tech-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    min-width: 60px;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    
    img {
      width: 40px;
      height: 40px;
      object-fit: contain;
      filter: grayscale(100%) brightness(0.8);
      opacity: 0.4;
      transition: all 0.4s ease;
    }

    span {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--gray);
      text-transform: uppercase;
      letter-spacing: 2px;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.4s ease;
      white-space: nowrap;
    }

    &:hover {
      transform: scale(1.2);
      img {
        filter: grayscale(0%) drop-shadow(0 0 10px var(--primary));
        opacity: 1;
      }
      span {
        opacity: 1;
        transform: translateY(0);
        color: var(--white);
      }
    }
  }
`;

export default function TechMarquee() {
  const [icons, setIcons] = useState([]);

  useEffect(() => {
    try {
      // Logic mirrored from TechSphere to grab EVERY SVG in the folder
      const context = require.context('../../images/svgs', false, /\.svg$/);
      const paths = context.keys().map(key => ({
        path: context(key),
        // Extract a clean name (e.g., "./react.svg" -> "react")
        name: key.split('/').pop().split('.')[0]
      }));
      setIcons(paths);
    } catch (err) {
      console.error("Marquee Icon Load Error:", err);
    }
  }, []);

  if (icons.length === 0) return null;

  // We triple the array to ensure there's no visible "reset" during the infinite scroll
  const displayIcons = [...icons, ...icons, ...icons];

  return (
    <MarqueeWrapper>
      <div className="marquee-track">
        {displayIcons.map((item, index) => (
          <div className="tech-card" key={index}>
            <img src={item.path.default || item.path} alt={item.name} />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </MarqueeWrapper>
  );
}