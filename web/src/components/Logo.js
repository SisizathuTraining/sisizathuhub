import React from 'react';
// import { GrTechnology } from 'react-icons/gr';
import { StaticImage } from 'gatsby-plugin-image';
import LogoStyles from '../styles/LogoStyles';

function Logo() {
  const width = 50;
  const height = 50;
  return (
    <LogoStyles to="/">
      <StaticImage 
        src="../images/sisizathuhub.jpg" 
        width={width} 
        height={height} 
        /* These two lines force the image to distort and squeeze into the 50x50 box */
        objectFit="fill"
        imgStyle={{ objectFit: "fill" }}
      />
    </LogoStyles>
  );
}

export default Logo;