import React from 'react';
import { GatsbyImage } from 'gatsby-plugin-image';
import Button from '../buttons/Button';
import { buttonTypes } from '../../constants/buttonTypes';
import { CategoryItemStyles } from '../../styles/category/CategoryItemStyles';
import { Title } from '../typography/Title';
import ConstrainedPortableText from '../ConstrainedPortableText';

function ActivityItem({ title, description, slug, image }) {
  return (
    <CategoryItemStyles>
      {image?.asset?.gatsbyImageData && (
        <div className="activity-image-container">
          <GatsbyImage
            image={image.asset.gatsbyImageData}
            alt={image.alt || title}
            className="activity-image"
            objectFit="fill"
          />
        </div>
      )}
      <Title className="title">{title}</Title>
      <div className="text">
        <ConstrainedPortableText value={description} />
      </div>
      <Button to={`/services/${slug.current}`} variant={buttonTypes.outline}>
        More
      </Button>
    </CategoryItemStyles>
  );
}

export default ActivityItem;