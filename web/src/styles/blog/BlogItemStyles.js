import styled from 'styled-components';

export const BlogItemStyles = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  
  /* SLEEK MODERN GLASS */
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 1.5rem;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  z-index: 1;

  /* HOVER EFFECTS */
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(99, 102, 241, 0.15);
    border-color: rgba(255, 255, 255, 0.1);
    background: rgba(15, 23, 42, 0.6);

    .img [data-main-image] {
      transform: scale(1.05);
    }
  }

  .img {
    height: 220px;
    margin-bottom: 2rem;
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    overflow: hidden;
    [data-main-image] {
      transition: 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
  }

  .title-link { text-decoration: none; }
  .title {
    font-size: 2.2rem;
    margin-bottom: 1.5rem;
    color: var(--white);
    line-height: 1.3;
  }

  .meta-container {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    flex-grow: 1;
  }

  .publishedAt, .categoriesText {
    font-size: 1.3rem;
    color: rgba(255, 255, 255, 0.6);
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin: 0;
    
    a {
      color: rgba(255, 255, 255, 0.8);
      &:hover { color: var(--primary); text-decoration: underline;}
    }
  }

  @media only screen and (max-width: 768px) {
    padding: 1.5rem;
    .title { font-size: 1.8rem; }
    .img { height: 180px; }
  }
`;