import { graphql } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import React from "react";
import MyPortableText from "../components/MyPortableText";
import PageSpace from "../components/PageSpace";
import SEO from "../components/seo";
import { SingleCategoryStyles } from "../styles/category/SingleCategoryStyles";
import { Title } from "../components/typography/Title"; // Import Title

export const query = graphql`
  query SingleActivity($id: String!) {
    sanityActivity(id: { eq: $id }) {
      title
      _rawDescription
      _rawBody 
      coverImage {
        asset {
          gatsbyImageData
        }
        alt
      }
    }
  }
`;

function SingleActivity({ data }) {
  const activity = data.sanityActivity;

  return (
    <PageSpace top={80} bottom={100}>
      <SingleCategoryStyles>
        <div className="container">
          <SEO title={`Sisizathu Hub - ${activity.title}`} /> 
          
          {/* MODERN FLEXBOX HEADER */}
          <div className="custom-page-header">
            <div className="header-content">
              <Title style={{marginBottom: "2rem"}}>{activity.title}</Title>
              <MyPortableText value={activity._rawDescription} />
            </div>
            
            {activity?.coverImage?.asset?.gatsbyImageData && (
              <div className="header-image-container">
                <GatsbyImage
                  image={activity.coverImage.asset.gatsbyImageData}
                  alt={activity.coverImage.alt || activity.title}
                  className="modern-pulse-image"
                />
              </div>
            )}
          </div>

          <hr style={{ margin: '4rem 0', opacity: '0.1' }} />
          <div className="body-content">
             <MyPortableText value={activity._rawBody} />
          </div>
        </div>
      </SingleCategoryStyles>
    </PageSpace>
  );
}

export default SingleActivity;