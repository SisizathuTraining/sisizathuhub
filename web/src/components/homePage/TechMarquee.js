import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const MarqueeContainer = styled.div`
  width: 100%;
  overflow: hidden;
  padding: 3rem 0;
  background: linear-gradient(90deg, rgba(3,7,18,1) 0%, rgba(15,23,42,0.6) 50%, rgba(3,7,18,1) 100%);
  border-top: 1px solid rgba(255,255,255,0.03);
  border-bottom: 1px solid rgba(255,255,255,0.03);
  position: relative;
  display: flex;
  align-items: center;

  &::before, &::after {
    content: '';
    position: absolute;
    top: 0;
    width: 150px;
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

  .marquee-content {
    display: flex;
    width: fit-content;
    animation: ${scroll} 40s linear infinite;
    gap: 4rem;
    padding-left: 4rem;

    &:hover {
      animation-play-state: paused;
    }
  }

  .tech-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    opacity: 0.5;
    transition: opacity 0.3s ease;
    filter: grayscale(100%);

    &:hover {
      opacity: 1;
      filter: grayscale(0%);
    }

    img {
      width: 35px;
      height: 35px;
      object-fit: contain;
    }

    span {
      font-size: 1.4rem;
      font-weight: 600;
      color: var(--gray);
      letter-spacing: 1px;
    }
  }
`;

export default function TechMarquee() {
  const [iconPaths, setIconPaths] = useState([]);

  useEffect(() => {
    try {
      // Import a select few recognizable logos
      const context = require.context('../../images/svgs', false, /react\.svg|aws\.svg|nodejs\.svg|typescript\.svg|python\.svg|firebase\.svg|docker\.svg|graphql\.svg$/);
      const paths = context.keys().map(key => ({
        path: context(key),
        name: key.replace('./', '').replace('.svg', '').toUpperCase()
      }));
      setIconPaths(paths);
    } catch (err) {
      console.error(err);
    }
  }, []);

  if (iconPaths.length === 0) return null;

  // Duplicate the array to create the seamless infinite loop
  const duplicatedIcons = [...iconPaths, ...iconPaths, ...iconPaths];

  return (
    <MarqueeContainer>
      <div className="marquee-content">
        {duplicatedIcons.map((item, index) => (
          <div className="tech-item" key={index}>
            <img src={item.path.default || item.path} alt={item.name} />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </MarqueeContainer>
  );
}