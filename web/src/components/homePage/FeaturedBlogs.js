import { graphql, useStaticQuery } from "gatsby";
import React from "react";
import { FeaturedBlogsStyles } from "../../styles/homePage/FeaturedBlogsStyles";
import BlogGrid from "../blog/BlogGrid";
import ParagraphText from "../typography/ParagraphText";
import { SectionTitle } from "../typography/Title";

function FeaturedBlogs() {
  const data = useStaticQuery(graphql`
    {
      allSanitySpotlight(filter: { _id: { eq: "spotlightItems" } }) {
        nodes {
          blogs {
            ... on SanityBlog {
              _type
              id
              title
              publishedAt
              slug {
                current
              }
              categories {
                title
                slug {
                  current
                }
              }
              coverImage {
                alt
                asset {
                  gatsbyImageData
                }
              }
            }
            ... on SanityPublication {
              _type
              id
              title
              publishedAt: _createdAt
              slug {
                current
              }
              coverImage {
                alt
                asset {
                  gatsbyImageData
                }
              }
            }
          }
        }
      }
    }
  `);

  const spotlightNode = data.allSanitySpotlight.nodes[0];
  const rawBlogs = spotlightNode?.blogs || [];

  // Map the items and determine the URL prefix based on the Sanity Type
  const spotlightBlogs = rawBlogs.map((item) => ({
    ...item,
    categories: item.categories || [],
    prefix: item._type === "publication" ? "publications" : "spotlight",
  }));

 return (
      <FeaturedBlogsStyles>
        <SectionTitle className="centre__text">
          Intelligence & Case Studies
        </SectionTitle>
        <ParagraphText className="featuredBlogs__text" style={{margin: '0 auto 4rem auto', textAlign: 'center'}}>
          Explore our latest insights, cybersecurity threat analyses, and software engineering case studies. See how we are actively redefining the digital landscape.
        </ParagraphText>
        <BlogGrid blogs={spotlightBlogs} />
      </FeaturedBlogsStyles>
    );
}

export default FeaturedBlogs;

