import { graphql } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import React from "react";
import BlogGrid from "../components/blog/BlogGrid";
import MyPortableText from "../components/MyPortableText";
import PageSpace from "../components/PageSpace";
import SEO from "../components/seo";
import { SingleCategoryStyles } from "../styles/category/SingleCategoryStyles";
import { SectionTitle } from "../components/typography/Title";
import SectionDivider from "../components/SectionDivider"; // <-- Imported Divider

export const query = graphql`
  query SingleCategory($id: String!) {
    sanityCategory(id: { eq: $id }) {
      title
      _rawDescription
      coverImage {
        asset {
          gatsbyImageData
        }
        alt
      }
    }
    allSanityBlog(filter: { categories: { elemMatch: { id: { eq: $id } } } }) {
      nodes {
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
    }
  }
`;

function SingleCategory({ data }) {
  const category = data.sanityCategory;
  const blogs = data.allSanityBlog.nodes;

  return (
    <PageSpace top={100} bottom={100}>
      <SingleCategoryStyles>
        <div className="container">
          <SEO title={`Sisizathu Hub - ${category.title}`} />
          
          {/* INNOVATIVE CATEGORY HERO SECTION */}
          <div className="category-hero">
            <div className="category-hero__content">
              <h1 className="category-title">{category.title}</h1>
              <div className="category-description">
                <MyPortableText value={category._rawDescription} />
              </div>
            </div>
            
            {category?.coverImage?.asset?.gatsbyImageData && (
              <div className="category-hero__image-wrapper">
                <GatsbyImage
                  image={category.coverImage.asset.gatsbyImageData}
                  alt={category.coverImage.alt || category.title}
                  className="category-cover-image"
                />
              </div>
            )}
          </div>

          {/* ELEGANT SECTION DIVIDER */}
          <SectionDivider />

          {/* RELATED POSTS GRID */}
          <div className="category-posts-section">
            <SectionTitle className="posts-section-title">
              Intelligence & Assets in this Category
            </SectionTitle>
            
            {blogs.length > 0 ? (
              <BlogGrid blogs={blogs} />
            ) : (
              <p className="no-posts-msg">
                We are currently compiling intelligence for this specific category. Check back soon.
              </p>
            )}
          </div>

        </div>
      </SingleCategoryStyles>
    </PageSpace>
  );
}

export default SingleCategory;