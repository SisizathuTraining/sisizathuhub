import styled from 'styled-components';

export const CustomImageStyles = styled.div`
  .custom-image {
    float: left; /* Forces text to wrap around the right side */
    width: 40%; 
    max-width: 400px;
    margin: 0.5rem 3rem 1.5rem 0; /* Margin on right/bottom to push text away */
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.4);
    shape-outside: margin-box; /* Allows text to contour nicely */
  }

  @media (max-width: 768px) {
    .custom-image {
      float: none;
      width: 100%;
      max-width: 100%;
      margin: 1rem 0 2rem 0;
    }
  }
`;