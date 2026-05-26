import styled, { keyframes } from 'styled-components';

/* Reusable Animations */
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 15px rgba(0, 229, 255, 0.2); transform: scale(1); }
  100% { box-shadow: 0 0 40px rgba(0, 229, 255, 0.6); transform: scale(1.02); }
`;

const floatImage = keyframes`
  0% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
  100% { transform: translateY(0); }
`;

export const SingleCategoryStyles = styled.div`
  
  /* ========================================================
     1. STYLES FOR SINGLE-ACTIVITY.JS (SERVICES)
     ======================================================== */
  .custom-page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6rem;
    padding: 2rem 0;

    .header-content {
      flex: 1;
      padding-right: 2rem;
    }

    .header-image-container {
      flex: 1;
      max-width: 45%;
      border-radius: 24px;
      overflow: hidden;
      animation: ${pulseGlow} 3s infinite alternate;
      border: 1px solid rgba(0, 229, 255, 0.3);
    }

    .modern-pulse-image {
      width: 100%;
      height: auto;
      object-fit: cover;
    }
  }

  .body-content::after {
    content: "";
    display: table;
    clear: both;
  }

  /* ========================================================
     2. NEW INNOVATIVE STYLES FOR SINGLE-CATEGORY.JS
     ======================================================== */
  .category-hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
    align-items: center;
    
    /* Sleek Glassmorphic Container */
    background: rgba(15, 23, 42, 0.5);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 30px;
    padding: 6rem 5rem;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
    position: relative;
    overflow: hidden;
  }

  /* Neon Top Accent Line */
  .category-hero::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 5px;
    background: linear-gradient(90deg, var(--secondary), var(--primary));
  }

  .category-title {
    font-size: clamp(3.2rem, 4vw, 4.5rem);
    font-family: 'Poppins', sans-serif;
    font-weight: 800;
    line-height: 1.15;
    margin-bottom: 2.5rem;
    background: linear-gradient(135deg, #ffffff 40%, var(--primary) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .category-description {
    font-size: 1.6rem;
    color: var(--gray);
    line-height: 1.8;
    
    p { margin-bottom: 1.5rem; }
  }

  .category-hero__image-wrapper {
    border-radius: 20px;
    overflow: hidden;
    animation: ${floatImage} 6s ease-in-out infinite; /* Smooth hovering effect */
    box-shadow: 0 20px 40px rgba(0,0,0,0.6);
    border: 1px solid rgba(255, 255, 255, 0.1);
    position: relative;
    aspect-ratio: 4/3;
  }

  /* Inner subtle glow over the image */
  .category-hero__image-wrapper::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 20px;
    box-shadow: inset 0 0 30px rgba(0, 229, 255, 0.2);
    pointer-events: none;
  }

  .category-cover-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* --- POSTS SECTION --- */
  .posts-section-title {
    text-align: center;
    margin-bottom: 1rem;
  }

  .no-posts-msg {
    text-align: center;
    font-size: 1.6rem;
    color: var(--gray);
    margin-top: 3rem;
    font-style: italic;
  }

  /* ========================================================
     RESPONSIVE QUERIES
     ======================================================== */
  @media only screen and (max-width: 900px) {
    .category-hero {
      grid-template-columns: 1fr;
      padding: 4rem 3rem;
      gap: 4rem;
    }
    .custom-page-header {
      flex-direction: column-reverse;
      gap: 3rem;
      .header-content { padding-right: 0; }
      .header-image-container { max-width: 100%; }
    }
  }

  @media only screen and (max-width: 600px) {
    .category-hero {
      padding: 3rem 2rem;
    }
  }
`;