import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import CategoryGrid from '../category/CategoryGrid';
import { SectionTitle } from '../typography/Title';
import ParagraphText from '../typography/ParagraphText';

function HomeCategories() {
  const data = useStaticQuery(graphql`
    {
      allSanityCategory(sort: { fields: _createdAt, order: DESC }, limit: 6) {
        nodes {
          id
          title
          slug { current }
          _rawDescription
          coverImage {
            alt
            asset { gatsbyImageData }
          }
        }
      }
    }
  `);

  return (
    <div style={{ padding: '6rem 0' }}>
      <SectionTitle className="centre__text">Our Intervention Departments</SectionTitle>
      <ParagraphText className="centre__text" style={{ maxWidth: '600px', margin: '0 auto 4rem auto' }}>
        Explore our overarching departments, meticulously designed to secure, automate, and scale your enterprise.
      </ParagraphText>
      <CategoryGrid categories={data.allSanityCategory.nodes} />
    </div>
  );
}

export default HomeCategories;