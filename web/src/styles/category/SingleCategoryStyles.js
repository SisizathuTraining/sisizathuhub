import styled, { keyframes } from 'styled-components';

const pulseGlow = keyframes`
  0% { box-shadow: 0 0 15px rgba(0, 229, 255, 0.2); transform: scale(1); }
  100% { box-shadow: 0 0 40px rgba(0, 229, 255, 0.6); transform: scale(1.02); }
`;

export const SingleCategoryStyles = styled.div`
  .custom-page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6rem; /* Huge padding between text and image */
    padding: 2rem 0;

    .header-content {
      flex: 1;
      padding-right: 2rem; /* Extra padding exclusively from the left of the image */
    }

    .header-image-container {
      flex: 1;
      max-width: 45%; /* Image takes up slightly less than half */
      border-radius: 24px;
      overflow: hidden;
      animation: ${pulseGlow} 3s infinite alternate; /* Subtle glowing pulse */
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
    clear: both; /* Prevents floated magazine images from overflowing */
  }

  @media only screen and (max-width: 768px) {
    .custom-page-header {
      flex-direction: column-reverse;
      gap: 3rem;
      
      .header-content {
        padding-right: 0;
      }
      
      .header-image-container {
        max-width: 100%;
      }
    }
  }
`;