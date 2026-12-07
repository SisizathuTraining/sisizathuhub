# Project Overview

## Project Summary
- Total Files (tracked): 118

### Language Breakdown
- JavaScript: 106 files (89.8%)
- JSON: 9 files (7.6%)
- Markdown: 2 files (1.7%)
- NDJSON: 1 files (0.8%)

## Project Structure

```
.
├── 🧠 studio
│   ├── 🧩 components
│   │   └── 🟨 SidebarList.js
│   ├── 📁 config
│   │   ├── 🧠 @sanity
│   │   │   ├── 🔧 data-aspects.json
│   │   │   ├── 📄⚛️ default-layout.json
│   │   │   ├── 🔧 default-login.json
│   │   │   └── 🔧 form-builder.json
│   │   └── 📄 .checksums
│   ├── 📁 plugins
│   │   └── 📄 .gitkeep
│   ├── 📁 schemas
│   │   ├── 📁 documents
│   │   │   ├── 🟨 author.js
│   │   │   ├── 🟨 blog.js
│   │   │   ├── 🟨 category.js
│   │   │   ├── 🟨 objective.js
│   │   │   ├── 🟨 publication.js
│   │   │   ├── 🟨 service.js
│   │   │   ├── 🟨 spotlight.js
│   │   │   └── 🟨 value.js
│   │   ├── 📁 objects
│   │   │   ├── 🟨 customImage.js
│   │   │   ├── 🟨 normalText.js
│   │   │   └── 🟨 richText.js
│   │   └── 🟨 schema.js
│   ├── 📁 static
│   │   ├── 📄 .gitkeep
│   │   └── 📄 favicon.ico
│   ├── 🔒 .env.production
│   ├── 📄 .gitignore
│   ├── 🔧 package.json
│   ├── 🔧 sanity.json
│   ├── 🔧 tsconfig.json
│   └── 📄 yarn.lock
├── 🌐 web
│   ├── 📂 src
│   │   ├── 🧩 components
│   │   │   ├── 📁 author
│   │   │   │   ├── 🟨 AuthorGrid.js
│   │   │   │   └── 🟨 AuthorItem.js
│   │   │   ├── 📁 blog
│   │   │   │   ├── 🟨 BlogGrid.js
│   │   │   │   └── 🟨 BlogItem.js
│   │   │   ├── 📁 buttons
│   │   │   │   ├── 🟨 ActionButton.js
│   │   │   │   └── 🟨 Button.js
│   │   │   ├── 📁 category
│   │   │   │   ├── 🟨 ActivityGrid.js
│   │   │   │   ├── 🟨 ActivityItem.js
│   │   │   │   ├── 🟨 CategoryGrid.js
│   │   │   │   ├── 🟨 CategoryItem.js
│   │   │   │   ├── 🟨 ObjectiveGrid.js
│   │   │   │   ├── 🟨 ObjectiveItem.js
│   │   │   │   ├── 🟨 ValueGrid.js
│   │   │   │   └── 🟨 ValueItem.js
│   │   │   ├── 📁 homePage
│   │   │   │   ├── 🟨 ContactSection.js
│   │   │   │   ├── 🟨 FeaturedBlogs.js
│   │   │   │   ├── 🟨 HeroSection.js
│   │   │   │   ├── 🟨 HomeCategories.js
│   │   │   │   ├── 🟨 PricingServices.js
│   │   │   │   ├── 🟨 TechMarquee.js
│   │   │   │   └── 🟨 TopCategories.js
│   │   │   ├── 📁 search
│   │   │   │   ├── 🟨 SearchField.js
│   │   │   │   ├── 🟨 SearchModal.js
│   │   │   │   ├── 🟨 SearchResult.js
│   │   │   │   └── 🟨 SearchResultItem.js
│   │   │   ├── 📁 typography
│   │   │   │   ├── 🟨 ParagraphText.js
│   │   │   │   └── 🟨 Title.js
│   │   │   ├── 🟨 ConstrainedPortableText.js
│   │   │   ├── 🟨 Footer.js
│   │   │   ├── 🟨 Header.js
│   │   │   ├── 📄⚛️ Layout.js
│   │   │   ├── 🟨 Logo.js
│   │   │   ├── 🟨 MyPortableText.js
│   │   │   ├── 🟨 PageHeader.js
│   │   │   ├── 🟨 PageSpace.js
│   │   │   ├── 🟨 Pagination.js
│   │   │   ├── 🟨 SectionDivider.js
│   │   │   ├── 🟨 seo.js
│   │   │   └── 🟨 TechSphere.js
│   │   ├── 📁 constants
│   │   │   ├── 🟨 buttonTypes.js
│   │   │   ├── 🟨 menu.js
│   │   │   └── 🟨 socialLinks.js
│   │   ├── 📁 contexts
│   │   │   └── 🟨 searchModalContext.js
│   │   ├── 🖼️ images
│   │   │   ├── 📁 svgs
│   │   │   │   ├── 📄 analytics.png
│   │   │   │   ├── 📄 analytics.svg
│   │   │   │   ├── 📄 android.png
│   │   │   │   ├── 📄 android.svg
│   │   │   │   ├── 📄 aws.png
│   │   │   │   ├── 📄 aws.svg
│   │   │   │   ├── 📄 c#.png
│   │   │   │   ├── 📄 c#.svg
│   │   │   │   ├── 📄 c++.png
│   │   │   │   ├── 📄 c++.svg
│   │   │   │   ├── 📄 codeigniter.png
│   │   │   │   ├── 📄 codeigniter.svg
│   │   │   │   ├── 📄 figma.png
│   │   │   │   ├── 📄 figma.svg
│   │   │   │   ├── 📄 firebase.png
│   │   │   │   ├── 📄 firebase.svg
│   │   │   │   ├── 📄 flutter.png
│   │   │   │   ├── 📄 flutter.svg
│   │   │   │   ├── 📄 gatsby.png
│   │   │   │   ├── 📄 gatsby.svg
│   │   │   │   ├── 📄 git.png
│   │   │   │   ├── 📄 git.svg
│   │   │   │   ├── 📄 github.png
│   │   │   │   ├── 📄 graphql.png
│   │   │   │   ├── 📄 graphql.svg
│   │   │   │   ├── 📄 html5.png
│   │   │   │   ├── 📄 html5.svg
│   │   │   │   ├── 📄 jamstack.png
│   │   │   │   ├── 📄 jamstack.svg
│   │   │   │   ├── 📄 java.png
│   │   │   │   ├── 📄 java.svg
│   │   │   │   ├── 📄 js.png
│   │   │   │   ├── 📄 js.svg
│   │   │   │   ├── 📄 kotlin.png
│   │   │   │   ├── 📄 kotlin.svg
│   │   │   │   ├── 📄 laravel.png
│   │   │   │   ├── 📄 laravel.svg
│   │   │   │   ├── 📄 net.png
│   │   │   │   ├── 📄 net.svg
│   │   │   │   ├── 📄 netlify2.png
│   │   │   │   ├── 📄 netlify2.svg
│   │   │   │   ├── 📄 networkx.png
│   │   │   │   ├── 📄 networkx.svg
│   │   │   │   ├── 📄 nitro.png
│   │   │   │   ├── 📄 nitro.svg
│   │   │   │   ├── 📄 nodejs.png
│   │   │   │   ├── 📄 nodejs.svg
│   │   │   │   ├── 📄 npm2.png
│   │   │   │   ├── 📄 npm2.svg
│   │   │   │   ├── 📄 react.png
│   │   │   │   ├── 📄 react.svg
│   │   │   │   ├── 📄 reactnative.png
│   │   │   │   ├── 📄 reactnative.svg
│   │   │   │   ├── 📄 realm.png
│   │   │   │   ├── 📄 realm.svg
│   │   │   │   ├── 📄 redux.png
│   │   │   │   ├── 📄 redux.svg
│   │   │   │   ├── 🧠 sanity.png
│   │   │   │   ├── 🧠 sanity.svg
│   │   │   │   ├── 📄 selenium.png
│   │   │   │   ├── 📄 selenium.svg
│   │   │   │   ├── 📄 socketio.png
│   │   │   │   ├── 📄 socketio.svg
│   │   │   │   ├── 📄 solidjs.png
│   │   │   │   ├── 📄 solidjs.svg
│   │   │   │   ├── 📄 sqlite.png
│   │   │   │   ├── 📄 sqlite.svg
│   │   │   │   ├── 📄 stackblitz.png
│   │   │   │   ├── 📄 stackblitz.svg
│   │   │   │   ├── 📄 stripe.png
│   │   │   │   ├── 📄 stripe.svg
│   │   │   │   ├── 📄 supabase.png
│   │   │   │   ├── 📄 supabase.svg
│   │   │   │   ├── 📄 sveltejs.png
│   │   │   │   ├── 📄 sveltejs.svg
│   │   │   │   ├── 📄 swift.png
│   │   │   │   ├── 📄 swift.svg
│   │   │   │   ├── 🌬️ tailwindcss.png
│   │   │   │   ├── 🌬️ tailwindcss.svg
│   │   │   │   ├── 📄 tencentcloud.png
│   │   │   │   ├── 📄 tencentcloud.svg
│   │   │   │   ├── 📄 tensorflow.png
│   │   │   │   ├── 📄 tensorflow.svg
│   │   │   │   ├── 📄 terraform.png
│   │   │   │   ├── 📄 terraform.svg
│   │   │   │   ├── 📄 typescript.png
│   │   │   │   ├── 📄 typescript.svg
│   │   │   │   ├── 📄 unity.png
│   │   │   │   ├── 📄 unity.svg
│   │   │   │   ├── 📄 unsplash.png
│   │   │   │   ├── 📄 unsplash.svg
│   │   │   │   ├── 📄 v8.png
│   │   │   │   ├── 📄 v8.svg
│   │   │   │   ├── 📄 vapor.png
│   │   │   │   ├── 📄 vapor.svg
│   │   │   │   ├── 📄 visualstudio.png
│   │   │   │   ├── 📄 visualstudio.svg
│   │   │   │   ├── 📄 webstorm.png
│   │   │   │   ├── 📄 webstorm.svg
│   │   │   │   ├── 📄 windows8.svg
│   │   │   │   ├── 📄 wordpress.png
│   │   │   │   ├── 📄 wordpress.svg
│   │   │   │   ├── 📄 xamarin.png
│   │   │   │   ├── 📄 xamarin.svg
│   │   │   │   ├── 📄 xcode.png
│   │   │   │   ├── 📄 xcode.svg
│   │   │   │   ├── 📄 yaml.png
│   │   │   │   ├── 📄 yaml.svg
│   │   │   │   ├── 📄 yarn.png
│   │   │   │   ├── 📄 yarn.svg
│   │   │   │   ├── 📄 zig.png
│   │   │   │   └── 📄 zig.svg
│   │   │   ├── 📄 background.svg
│   │   │   ├── 📄 demt.ico.jpg
│   │   │   ├── 📄 hero1.jpg
│   │   │   ├── 📄 hero2.png
│   │   │   ├── 📄 hero3.jpg
│   │   │   ├── 📄 hero4.jpg
│   │   │   ├── 📄 sisizathuhub.jpg
│   │   │   └── 📄 sisizathulogo.png
│   │   ├── 📑 pages
│   │   │   ├── 🟨 404.js
│   │   │   └── 🟨 index.js
│   │   ├── 🎨 styles
│   │   │   ├── 📁 author
│   │   │   │   ├── 🟨 AuthorGridStyles.js
│   │   │   │   ├── 🟨 AuthorItemStyles.js
│   │   │   │   └── 🟨 SingleAuthorStyles.js
│   │   │   ├── 📁 blog
│   │   │   │   ├── 🟨 BlogGridStyles.js
│   │   │   │   ├── 🟨 BlogItemStyles.js
│   │   │   │   └── 🟨 SingleBlogStyles.js
│   │   │   ├── 📁 buttons
│   │   │   │   ├── 🟨 ActionButtonStyles.js
│   │   │   │   └── 🟨 ButtonStyles.js
│   │   │   ├── 📁 category
│   │   │   │   ├── 🟨 CategoryGridStyles.js
│   │   │   │   ├── 🟨 CategoryItemStyles.js
│   │   │   │   └── 🟨 SingleCategoryStyles.js
│   │   │   ├── 📁 homePage
│   │   │   │   ├── 🟨 FeaturedBlogsStyles.js
│   │   │   │   ├── 🟨 HeroSectionStyles.js
│   │   │   │   └── 🟨 TopCategoriesStyles.js
│   │   │   ├── 📁 search
│   │   │   │   ├── 🟨 SearchFieldStyles.js
│   │   │   │   ├── 🟨 SearchModalStyles.js
│   │   │   │   └── 🟨 SearchResultItemStyles.js
│   │   │   ├── 📁 typography
│   │   │   │   ├── 🟨 ParagraphTextStyles.js
│   │   │   │   └── 🟨 SectionTitleStyles.js
│   │   │   ├── 🟨 CustomImageStyles.js
│   │   │   ├── 🟨 FooterStyles.js
│   │   │   ├── 🟨 GlobalStyles.js
│   │   │   ├── 🟨 HeaderStyles.js
│   │   │   ├── 🟨 HomePageStyles.js
│   │   │   ├── 🟨 LogoStyles.js
│   │   │   ├── 🟨 NotFoundPageStyles.js
│   │   │   ├── 🟨 PageHeaderStyles.js
│   │   │   ├── 🟨 PageSpaceStyles.js
│   │   │   └── 🟨 PaginationStyles.js
│   │   ├── 📁 templates
│   │   │   ├── 🟨 activity-list.js
│   │   │   ├── 🟨 author-list.js
│   │   │   ├── 🟨 blog-list.js
│   │   │   ├── 🟨 category-list.js
│   │   │   ├── 🟨 publication-list.js
│   │   │   ├── 🟨 single-activity.js
│   │   │   ├── 🟨 single-author.js
│   │   │   ├── 🟨 single-blog.js
│   │   │   ├── 🟨 single-category.js
│   │   │   └── 🟨 single-publication.js
│   │   └── 🛠️ utils
│   │       └── 🟨 getSanityImageData.js
│   ├── 📁 static
│   │   └── 📄 demt.ico
│   ├── 🟨 .eslintrc.js
│   ├── 📄 .gitignore
│   ├── 🟨 gatsby-browser.js
│   ├── 🟨 gatsby-config.js
│   ├── 🟨 gatsby-node.js
│   ├── 🟨 gatsby-ssr.js
│   ├── 🔧 package.json
│   ├── 📝 README.md
│   └── 🟨 sanity-config.js
├── 📄 .eslintignore
├── 🟨 .eslintrc.js
├── 📄 .gitignore
├── 📄 banner.png
├── 🟨 generate_structure.js
├── 🔧 package.json
├── 📝 README.md
├── 📊 sanity-data-export.ndjson
└── 📄 yarn.lock
```

# File Contents (selected)

## `.eslintrc.js`
```
 1 | module.exports = {
 2 |   extends: ['wesbos'],
 3 |   rules: {
 4 |     'react/prop-types': 'off',
 5 |     'import/no-extraneous-dependencies': 'off',
 6 |     'global-require': 'off',
 7 |     'no-nested-ternary': 'off',
 8 |     'react/jsx-pascal-case': 'error',
 9 |   },
10 | };
```
## `README.md`
```
 1 | ![Mwenje-Geology](./mwenje.png)
 2 | 
 3 | # Mwenje Geology. By Christian Simbarashe Dombodzvuku
 4 | 
 5 | A complete full-stack web-app created with `JAMstack`. ([Gatsby.js](https://www.gatsbyjs.org/) & [Sanity.io](https://sanity.io)).
 6 | 
 7 | <a href="https://www.buymeacoffee.com/" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-blue.png" alt="Buy Me A Coffee" style="height: 45px !important;width: 162.75px !important;" ></a>
 8 | 
 9 | ---
10 | 
11 | ## Project Details
12 | 
13 | `Gatsby.js` was used for the frontend and `Sanity.io` for the headless CMS, with `graphql` used to source content
14 | 
15 | - [React.js](https://reactjs.org/)
16 | - [Gatsby.js](https://www.gatsbyjs.org/)
17 |   - [Gatsby-plugin-image](https://www.gatsbyjs.org/packages/gatsby-plugin-image/)
18 |     - Static Image & Gatsby Image
19 |   - Gatsby Page
20 |     - Normal Pages
21 |     - programmatically created pages
22 |   - Gatsby Pagination
23 |   - [Gatsby-plugin-local-search](https://www.gatsbyjs.org/packages/gatsby-plugin-local-search/)
24 |   - [GraphQL](https://graphql.org/)
25 |     - Static Query & Page Query
26 | - [Sanity.io](https://sanity.io/)
27 |   - Sanity Schema
28 |   - Custom Blocks
29 |     - Custom Rich-text Block
30 |     - Custom Code Block
31 |   - Studio Customization
32 | - [React-PortableText](https://github.com/portabletext/react-portabletext)
33 | - [Axios](https://www.npmjs.com/package/axios)
34 | 
35 | ## Tools Used
36 | 
37 | - UI Design: Figma
38 | - Code Editor: VS Code
39 | 
40 | ## License
41 | 
42 | [MIT][mit]
43 | 
44 | ✨🚀
45 | 
46 | [mit]: https://choosealicense.com/licenses/mit/
```
## `generate_structure.js`
```
  1 | #!/usr/bin/env node
  2 | 
  3 | /* eslint-disable */ // ← Prevents ESLint from breaking this file
  4 | 
  5 | /**
  6 |  * Advanced Project Structure Generator
  7 |  * With smart folder & tech-specific emojis
  8 |  *
  9 |  * Usage:
 10 |  *   node project_structure.js                      # tree + file contents with per-file line numbers
 11 |  *   node project_structure.js --no-content         # tree only
 12 |  *   node project_structure.js --no-line-numbers    # file contents without line numbers
 13 |  */
 14 | 
 15 | const fs = require("fs");
 16 | const path = require("path");
 17 | 
 18 | const OUTPUT_FILE = "project_structure.md";
 19 | 
 20 | const IGNORED_DIRS = new Set([
 21 |   "node_modules",
 22 |   ".git",
 23 |   "dist",
 24 |   "build",
 25 |   ".next",
 26 |   "out",
 27 |   "DerivedData",
 28 |   "Pods",
 29 |   ".build",
 30 |   "vendor",
 31 |   "__MACOSX",
 32 |   ".vscode",
 33 |   ".idea",
 34 | ]);
 35 | 
 36 | // Specific filenames to skip everywhere (tree and contents)
 37 | const IGNORED_FILES = new Set([
 38 |   "package-lock.json",
 39 |   "npm-shrinkwrap.json",
 40 |   OUTPUT_FILE,
 41 | ]);
 42 | 
 43 | const ALLOWED_EXT = new Set([
 44 |   ".js",
 45 |   ".ts",
 46 |   ".jsx",
 47 |   ".tsx",
 48 |   ".json",
 49 |   ".ndjson",
 50 |   ".html",
 51 |   ".css",
 52 |   ".scss",
 53 |   ".md",
 54 |   ".swift",
 55 |   ".m",
 56 |   ".mm",
 57 |   ".h",
 58 |   ".c",
 59 |   ".cpp",
 60 |   ".plist",
 61 |   ".xml",
 62 |   ".sh",
 63 |   ".php",
 64 |   ".blade.php",
 65 |   ".astro",
 66 |   ".vue",
 67 |   ".svelte"
 68 | ]);
 69 | 
 70 | const EXT_TO_LANG = {
 71 |   ".js": "JavaScript",
 72 |   ".ts": "TypeScript",
 73 |   ".jsx": "JSX",
 74 |   ".tsx": "TSX",
 75 |   ".json": "JSON",
 76 |   ".html": "HTML",
 77 |   ".css": "CSS",
 78 |   ".scss": "SCSS",
 79 |   ".md": "Markdown",
 80 |   ".ndjson": "NDJSON",
 81 |   ".swift": "Swift",
 82 |   ".m": "Objective-C",
 83 |   ".mm": "Objective-C++",
 84 |   ".h": "Header",
 85 |   ".c": "C",
 86 |   ".cpp": "C++",
 87 |   ".plist": "Plist",
 88 |   ".xml": "XML",
 89 |   ".sh": "Shell",
 90 |   ".php": "PHP",
 91 |   ".blade.php": "Blade",
 92 |   ".astro": "Astro",
 93 |   ".vue": "Vue",
 94 |   ".svelte": "Svelte"
 95 | };
 96 | 
 97 | // Single place to decide whether an entry should be skipped
 98 | function isIgnored(entry) {
 99 |   return IGNORED_DIRS.has(entry.name) || IGNORED_FILES.has(entry.name);
100 | }
101 | 
102 | // Helper to catch compound extensions like .blade.php
103 | function getFullExtension(filename) {
104 |   const lower = filename.toLowerCase();
105 |   if (lower.endsWith(".blade.php")) return ".blade.php";
106 |   return path.extname(lower);
107 | }
108 | 
109 | // Adds per-file line numbers (starting at 1 for each file)
110 | function addLineNumbers(content) {
111 |   const lines = content.split(/\r?\n/);
112 | 
113 |   // Drop the phantom empty line caused by a trailing newline
114 |   if (lines.length > 1 && lines[lines.length - 1] === "") lines.pop();
115 | 
116 |   const width = String(lines.length).length;
117 |   return lines
118 |     .map((line, i) => `${String(i + 1).padStart(width, " ")} | ${line}`)
119 |     .join("\n");
120 | }
121 | 
122 | // Tech-specific emoji mapping
123 | function getFileEmoji(filename) {
124 |   const ext = getFullExtension(filename);
125 |   const name = filename.toLowerCase();
126 | 
127 |   // React / Frontend Frameworks
128 |   if (
129 |     name.includes("app.") ||
130 |     name.includes("page.") ||
131 |     name.includes("layout.")
132 |   )
133 |     return "📄⚛️ ";
134 |   if (name.includes("component") || name.includes("comp.")) return "🧩 ";
135 |   if (ext === ".ndjson") return "📊 ";
136 |   if (ext === ".astro") return "🚀 ";
137 |   if (ext === ".vue") return "🟩 ";
138 |   if (ext === ".svelte") return "🧡 ";
139 |   if (ext === ".tsx" || ext === ".jsx") return "⚛️ ";
140 |   if (ext === ".ts") return "🔷 ";
141 |   if (ext === ".js") return "🟨 ";
142 | 
143 |   // Styling
144 |   if (ext === ".css" || ext === ".scss") return "🎨 ";
145 |   if (name.includes("tailwind")) return "🌬️ ";
146 |   if (name.includes("vite.config") || name.includes("astro.config")) return "⚡ ";
147 |   if (name.includes("webpack")) return "📦 ";
148 | 
149 |   // Config & Data
150 |   if (ext === ".json") return "🔧 ";
151 |   if (name.includes("config") || name.includes("setup")) return "⚙️ ";
152 |   if (name.includes("env")) return "🔒 ";
153 | 
154 |   // Sanity Studio
155 |   if (name.includes("sanity") || name.includes("schema")) return "🧠 ";
156 |   if (name.includes("desk") || name.includes("structure")) return "📋 ";
157 | 
158 |   // Backend / PHP / Laravel
159 |   if (ext === ".php" || ext === ".blade.php") return "🐘 ";
160 |   if (name.includes("controller")) return "🎮 ";
161 |   if (name.includes("model")) return "📊 ";
162 |   if (name.includes("route")) return "🛤️ ";
163 | 
164 |   // Default files
165 |   if (ext === ".md") return "📝 ";
166 |   if (ext === ".sh") return "🐚 ";
167 |   if (ext === ".ndjson") return "📊 ";
168 | 
169 |   return "📄 ";
170 | }
171 | 
172 | function getFolderEmoji(folderName) {
173 |   const name = folderName.toLowerCase();
174 | 
175 |   if (name === "src" || name === "source") return "📂 ";
176 |   if (name === "components" || name === "comp") return "🧩 ";
177 |   if (name === "pages" || name === "routes") return "📑 ";
178 |   if (name === "layouts") return "🖼️ ";
179 |   if (name === "styles" || name === "css" || name === "scss") return "🎨 ";
180 |   if (name === "public") return "🌐 ";
181 |   if (name === "studio") return "🧠 ";
182 |   if (name === "web") return "🌐 ";
183 |   if (name.includes("sanity")) return "🧠 ";
184 |   if (name.includes("api") || name === "server") return "🔌 ";
185 |   if (name.includes("utils") || name === "lib") return "🛠️ ";
186 |   if (name.includes("assets") || name.includes("images")) return "🖼️ ";
187 |   if (name.includes("tests") || name.includes("__tests__")) return "🧪 ";
188 | 
189 |   return "📁 ";
190 | }
191 | 
192 | // Walk function (collects files)
193 | function walk(dir, fileList = []) {
194 |   try {
195 |     const entries = fs.readdirSync(dir, { withFileTypes: true });
196 |     for (const entry of entries) {
197 |       if (isIgnored(entry)) continue;
198 | 
199 |       const fullPath = path.join(dir, entry.name);
200 |       if (entry.isDirectory()) {
201 |         walk(fullPath, fileList);
202 |       } else {
203 |         fileList.push(fullPath);
204 |       }
205 |     }
206 |   } catch (err) {
207 |     console.warn(`Warning: Could not read ${dir}`);
208 |   }
209 |   return fileList;
210 | }
211 | 
212 | function writeLine(stream, line = "") {
213 |   stream.write(line + "\n");
214 | }
215 | 
216 | // Stats
217 | function computeStats(files) {
218 |   const stats = { totalFiles: 0, languages: {} };
219 |   files.forEach((f) => {
220 |     const ext = getFullExtension(f);
221 |     if (!ALLOWED_EXT.has(ext)) return;
222 |     stats.totalFiles++;
223 |     const lang = EXT_TO_LANG[ext] || ext.slice(1).toUpperCase();
224 |     stats.languages[lang] = (stats.languages[lang] || 0) + 1;
225 |   });
226 |   return stats;
227 | }
228 | 
229 | function formatLanguageStats(stats) {
230 |   const total = stats.totalFiles || 1;
231 |   return Object.entries(stats.languages)
232 |     .sort((a, b) => b[1] - a[1])
233 |     .map(
234 |       ([lang, count]) =>
235 |         `- ${lang}: ${count} files (${((count / total) * 100).toFixed(1)}%)`,
236 |     );
237 | }
238 | 
239 | // Smart Tree with emojis
240 | function printTree(dir, prefix = "", stream) {
241 |   try {
242 |     let entries = fs
243 |       .readdirSync(dir, { withFileTypes: true })
244 |       .filter((entry) => !isIgnored(entry))
245 |       .sort((a, b) => {
246 |         if (a.isDirectory() && !b.isDirectory()) return -1;
247 |         if (!a.isDirectory() && b.isDirectory()) return 1;
248 |         return a.name.localeCompare(b.name);
249 |       });
250 | 
251 |     entries.forEach((entry, index) => {
252 |       const isLast = index === entries.length - 1;
253 |       const connector = isLast ? "└── " : "├── ";
254 |       const newPrefix = prefix + (isLast ? "    " : "│   ");
255 | 
256 |       if (entry.isDirectory()) {
257 |         const emoji = getFolderEmoji(entry.name);
258 |         writeLine(stream, prefix + connector + emoji + entry.name);
259 |         printTree(path.join(dir, entry.name), newPrefix, stream);
260 |       } else {
261 |         const emoji = getFileEmoji(entry.name);
262 |         writeLine(stream, prefix + connector + emoji + entry.name);
263 |       }
264 |     });
265 |   } catch (err) {}
266 | }
267 | 
268 | // ====================== MAIN ======================
269 | (function main() {
270 |   const args = process.argv.slice(2);
271 |   const NO_CONTENT = args.includes("--no-content");
272 |   const NO_LINE_NUMBERS = args.includes("--no-line-numbers");
273 |   const root = process.cwd();
274 |   const output = fs.createWriteStream(OUTPUT_FILE, { encoding: "utf8" });
275 | 
276 |   console.log("🔍 Scanning project...");
277 |   const files = walk(root);
278 |   const stats = computeStats(files);
279 | 
280 |   writeLine(output, "# Project Overview\n");
281 |   writeLine(output, "## Project Summary");
282 |   writeLine(output, `- Total Files (tracked): ${stats.totalFiles}\n`);
283 |   writeLine(output, "### Language Breakdown");
284 |   formatLanguageStats(stats).forEach((line) => writeLine(output, line));
285 |   writeLine(output, "");
286 | 
287 |   writeLine(output, "## Project Structure\n");
288 |   writeLine(output, "```");
289 |   writeLine(output, ".");
290 |   printTree(root, "", output);
291 |   writeLine(output, "```");
292 | 
293 |   if (!NO_CONTENT) {
294 |     writeLine(output, "\n# File Contents (selected)\n");
295 |     files.forEach((file) => {
296 |       const ext = getFullExtension(file);
297 |       if (!ALLOWED_EXT.has(ext)) return;
298 |       try {
299 |         let content = fs.readFileSync(file, "utf8");
300 |         if (!NO_LINE_NUMBERS) content = addLineNumbers(content);
301 |         writeLine(output, `## \`${path.relative(root, file)}\``);
302 |         writeLine(output, "```");
303 |         writeLine(output, content);
304 |         writeLine(output, "```");
305 |       } catch (e) {}
306 |     });
307 |   } else {
308 |     writeLine(
309 |       output,
310 |       "\n# File Contents\n(Skipped — run without `--no-content` to include)",
311 |     );
312 |   }
313 | 
314 |   output.end();
315 |   console.log(`✅ Done! Generated → ${OUTPUT_FILE}`);
316 | })();
```
## `package.json`
```
 1 | {
 2 |   "name": "react-js-fullstack-web-app",
 3 |   "version": "1.0.0",
 4 |   "description": "",
 5 |   "main": "index.js",
 6 |   "scripts": {},
 7 |   "keywords": [],
 8 |   "author": "christian simbarashe",
 9 |   "license": "ISC",
10 |   "devDependencies": {
11 |     "@babel/core": "^7.16.0",
12 |     "@babel/eslint-parser": "^7.16.3",
13 |     "@babel/preset-react": "^7.16.0",
14 |     "@types/node": "^16.11.12",
15 |     "@typescript-eslint/eslint-plugin": "^5.6.0",
16 |     "@typescript-eslint/parser": "^5.6.0",
17 |     "eslint": "^8.4.1",
18 |     "eslint-config-airbnb": "^19.0.2",
19 |     "eslint-config-airbnb-typescript": "^16.1.0",
20 |     "eslint-config-prettier": "^8.3.0",
21 |     "eslint-config-wesbos": "^3.0.2",
22 |     "eslint-plugin-html": "^6.2.0",
23 |     "eslint-plugin-import": "^2.25.3",
24 |     "eslint-plugin-jsx-a11y": "^6.5.1",
25 |     "eslint-plugin-prettier": "^4.0.0",
26 |     "eslint-plugin-react": "^7.27.1",
27 |     "eslint-plugin-react-hooks": "^4.3.0",
28 |     "prettier": "^2.5.1",
29 |     "typescript": "^4.5.2"
30 |   }
31 | }
```
## `sanity-data-export.ndjson`
```
 1 | {"_createdAt":"2026-05-26T08:19:28Z","_id":"drafts.98e9b1aa-7600-4f9b-a335-9fd702d337ad","_rev":"9xf6hz-5pf-7ch-gls-lf8kjsmss","_type":"value","_updatedAt":"2026-05-26T08:19:43Z","description":[{"_key":"1b40db5c71f8","_type":"block","children":[{"_key":"20192aadc7cb0","_type":"span","marks":[],"text":"For us, cybersecurity is never an afterthought, an add-on, or a post-launch plugin. It is the foundational layer of everything we build. Whether we are coding a mobile application, configuring a cloud server, or setting up a corporate email network, military-grade security protocols and privacy compliance are woven directly into the architecture from line one."}],"markDefs":[],"style":"normal"}],"title":"Security by Design (Uncompromising Defense)"}
 2 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.write","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[],"members":[]}
 3 | {"_createdAt":"2026-05-26T03:07:52Z","_id":"a5f7f7e7-cc0d-4301-90ea-1523fab66672","_rev":"6gTM2oZAs211odP4IeV2M1","_type":"blog","_updatedAt":"2026-05-26T09:12:04Z","author":{"_ref":"99e53b64-b239-40a3-aeb9-21b3de3acfb0","_type":"reference"},"body":[{"_key":"4aafb932f515","_type":"block","children":[{"_key":"6034aeebb2b60","_type":"span","marks":[],"text":"The True Cost of Digital Downtime"}],"markDefs":[],"style":"h1"},{"_key":"41578ded675a","_type":"block","children":[{"_key":"760b323b6eee0","_type":"span","marks":[],"text":"In an era where business happens at the speed of light, an offline application or a crashed website is catastrophic. For modern enterprises, digital infrastructure is the lifeblood of operations. If your server goes down during a critical sales push, or your internal API fails during a client onboarding, you lose more than just data—you lose credibility."}],"markDefs":[],"style":"normal"},{"_key":"e0eb6d729963","_type":"block","children":[{"_key":"7c36ca18cfd80","_type":"span","marks":[],"text":"This is why transitioning from cheap, shared hosting to a robust, High-Availability (HA) cloud architecture is a non-negotiable step for scaling SMMEs."}],"markDefs":[],"style":"normal"},{"_key":"f2ba06065f39","_type":"block","children":[{"_key":"56ea23493f710","_type":"span","marks":[],"text":"Decoding High-Availability Architecture"}],"markDefs":[],"style":"normal"},{"_key":"1ce3bf9490bf","_type":"block","children":[{"_key":"3e203fd386670","_type":"span","marks":[],"text":"High-Availability isn't just a buzzword; it is a strict architectural design principle aimed at ensuring a system meets a high level of operational performance—typically benchmarked at 99.9% to 99.99% uptime."}],"markDefs":[],"style":"normal"},{"_key":"b026ffaebba0","_type":"block","children":[{"_key":"c175147ef8ab0","_type":"span","marks":[],"text":"Achieving this requires several critical components:"}],"markDefs":[],"style":"normal"},{"_key":"49cea9a499dc","_type":"block","children":[{"_key":"0e399584b1980","_type":"span","marks":[],"text":"1. Redundancy and Failover"}],"markDefs":[],"style":"h3"},{"_key":"cc2217de353c","_type":"block","children":[{"_key":"d3b9ddcce4300","_type":"span","marks":[],"text":"A single point of failure is an architectural sin. In an HA setup, components are duplicated. If Server A experiences a hardware failure, the load balancer instantly and seamlessly redirects traffic to Server B. Your end-users experience zero disruption."}],"markDefs":[],"style":"normal"},{"_key":"bd6397d02269","_type":"block","children":[{"_key":"44a0f80703470","_type":"span","marks":[],"text":"2. Auto-Scaling"}],"markDefs":[],"style":"h3"},{"_key":"dc4cb1d14839","_type":"block","children":[{"_key":"d6658bbc8d120","_type":"span","marks":[],"text":"Traffic spikes should be a cause for celebration, not a reason for a server crash. Modern cloud infrastructure utilizes auto-scaling groups. If your application suddenly receives a 500% increase in traffic, the infrastructure automatically provisions new virtual machines to handle the load, scaling back down when the traffic subsides to save costs."}],"markDefs":[],"style":"normal"},{"_key":"15b0c1440b55","_type":"block","children":[{"_key":"8468d7f3aaad0","_type":"span","marks":[],"text":"3. Distributed Data Centers"}],"markDefs":[],"style":"h3"},{"_key":"31dd8745ff76","_type":"block","children":[{"_key":"3f5b2c525c260","_type":"span","marks":[],"text":"Natural disasters or localized power grid failures can take out entire data centers. By utilizing multi-AZ (Availability Zone) deployments, your data and applications are mirrored across geographically diverse locations."}],"markDefs":[],"style":"normal"},{"_key":"591ab756adf1","_type":"block","children":[{"_key":"71b4eab9638e0","_type":"span","marks":[],"text":"Sisizathu Hub's Cloud Dominance"}],"markDefs":[],"style":"normal"},{"_key":"af66b66b9834","_type":"block","children":[{"_key":"4224bb5eac9d0","_type":"span","marks":[],"text":"We provide SMMEs with the exact same infrastructural foundation utilized by global tech giants. Our high-availability hosting packages are designed to give you peace of mind."}],"markDefs":[],"style":"normal"},{"_key":"b292c229bad1","_type":"block","children":[{"_key":"198c12b039bd0","_type":"span","marks":[],"text":"We handle the complexities of load balancing, automated daily backups, scalable storage (from 2GB to infinite cloud buckets), and continuous maintenance. Furthermore, our infrastructure is hardened with server-side firewalls and DDOS protection to ensure that your digital footprint remains both fast and impregnable."}],"markDefs":[],"style":"normal"},{"_key":"2b2a3024405b","_type":"block","children":[{"_key":"469fd6896b660","_type":"span","marks":[],"text":"Build your enterprise on a foundation that will never crack under pressure. Partner with Sisizathu Hub for next-generation cloud infrastructure."}],"markDefs":[],"style":"normal"}],"categories":[{"_key":"8363c66e775d","_ref":"c0c54988-631e-465c-971a-b9b0cd71dc21","_type":"reference"}],"coverImage":{"_type":"customImage","alt":"High-Availability Cloud Infrastructure","asset":{"_ref":"image-020c2486bd54f9ba8d72a22d8ec98eb0e2332ec9-1000x667-jpg","_type":"reference"}},"excerpt":[{"_key":"81aa2f72a149","_type":"block","children":[{"_key":"e53f91179c390","_type":"span","marks":[],"text":"In the modern digital economy, downtime is more than an inconvenience; it's lost revenue and eroded brand trust. Explore the critical components of high-availability cloud infrastructure and how SMMEs can leverage enterprise-grade hosting for 99.9% uptime."}],"markDefs":[],"style":"normal"}],"publishedAt":"2026-05-21T03:05:00.000Z","slug":{"_type":"slug","current":"high-availability-cloud-infrastructure-scale"},"title":"The Foundation of Scale: Architecting High-Availability Cloud Infrastructure"}
 4 | {"_createdAt":"2026-05-26T07:57:47Z","_id":"spotlightItems","_rev":"u4SPfG4EtNHvvP9LxpLaZp","_type":"spotlight","_updatedAt":"2026-05-26T12:15:24Z","activity":[{"_key":"4352633ba090","_ref":"0d605712-0917-4e8e-8ef3-f603d1ef88a8","_type":"reference"},{"_key":"410e887a5d70","_ref":"53385541-46c6-475f-8cac-265f6007f164","_type":"reference"},{"_key":"3f8e3272c06c","_ref":"f94c9746-8455-467a-8db7-0fddef7c542a","_type":"reference"},{"_key":"dbed53c90b9f","_ref":"7215d926-06d6-433a-8f15-0e31ce2e1d23","_type":"reference"}],"blogs":[{"_key":"1a0d471c1145","_ref":"551378eb-f5ee-4c47-88e4-6556975f1faf","_type":"reference"},{"_key":"9411835d6148","_ref":"dd3f69cd-4c81-4164-8231-c0c20e172831","_type":"reference"},{"_key":"98f6ce4084cb","_ref":"a5f7f7e7-cc0d-4301-90ea-1523fab66672","_type":"reference"},{"_key":"243df242adb3","_ref":"e000ef54-28e2-4485-a22b-a87328e3a62b","_type":"reference"}],"title":"Sisizathu Hub Spotlight"}
 5 | {"_createdAt":"2026-05-26T02:40:35Z","_id":"7ab6a476-6520-463d-99b6-5c1caf568b15","_rev":"ABrvN9p4HTT2BOyLeS4tWk","_type":"category","_updatedAt":"2026-05-26T09:23:06Z","coverImage":{"_type":"customImage","alt":"cybersecurity","asset":{"_ref":"image-f87a1c1d10dcd241ad9317eaa9d9af47e7dfa72e-1280x720-jpg","_type":"reference"}},"description":[{"_key":"f6508eb340a7","_type":"block","children":[{"_key":"0cac011377100","_type":"span","marks":[],"text":"At the core of the modern digital economy is trust. Our Cybersecurity and Enterprise IT division is dedicated to architecting impenetrable digital fortresses for SMMEs. Moving beyond legacy perimeter defenses, we champion a Zero Trust Architecture (ZTA) backed by AI-driven threat intelligence. This category covers our continuous monitoring, vulnerability assessments, rapid incident response protocols, and strict adherence to POPIA/GDPR compliance. We don't just react to breaches; we preemptively neutralize threats, ensuring your enterprise data remains an uncompromisingly secure asset."}],"markDefs":[],"style":"normal"}],"slug":{"_type":"slug","current":"cybersecurity-enterprise-it"},"title":" Cybersecurity / Enterprise IT"}
 6 | {"_createdAt":"2026-05-26T08:21:08Z","_id":"6ec9eac5-1ffe-4d12-a77c-6eca6b674418","_rev":"I0iXcaXcQAt7kwv9RMPs5p","_type":"value","_updatedAt":"2026-05-26T15:00:19Z","description":[{"_key":"9bf850cea436","_type":"block","children":[{"_key":"7dadb40f8ed70","_type":"span","marks":[],"text":"We do not build for where our clients are today; we build for where they will be in the future. We value forward-thinking architecture. Every database we structure and every server we provision is designed to scale seamlessly. Our solutions grow dynamically alongside our clients, ensuring they never outgrow their own digital foundation."}],"markDefs":[],"style":"normal"}],"title":"Infinite Scalability (Future-Proofing)"}
 7 | {"_createdAt":"2026-05-26T03:06:25Z","_id":"c0c54988-631e-465c-971a-b9b0cd71dc21","_rev":"u4SPfG4EtNHvvP9Lxo33aB","_type":"category","_updatedAt":"2026-05-26T09:17:12Z","coverImage":{"_type":"customImage","alt":"web hosting","asset":{"_ref":"image-9a588cba7252a09624149c9f39336e3b5f6ebae0-1000x600-jpg","_type":"reference"}},"description":[{"_key":"d43600eca54a","_type":"block","children":[{"_key":"6fdfe0cbf2ff0","_type":"span","marks":[],"text":"An enterprise is only as strong as the infrastructure it runs on. This division focuses on providing SMMEs with the high-availability (HA), fault-tolerant cloud environments typically reserved for massive corporations. Covering everything from scalable cloud storage and distributed database management to load-balanced web hosting, we ensure 99.9% uptime for your critical applications. By leveraging auto-scaling groups and multi-location redundancy, we guarantee that your digital footprint remains fast, reliable, and entirely immune to sudden traffic spikes or localized hardware failures."}],"markDefs":[],"style":"normal"}],"slug":{"_type":"slug","current":"web-hosting-and-cloud-it-infrastructure"},"title":" Web Hosting \u0026 Cloud / IT Infrastructure"}
 8 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.retention._maximum_project","_rev":"1QfR2tqi3vNCPCHAnd1FhD","_type":"system.retention","_updatedAt":"2026-05-27T09:44:41Z","days":3,"maximum":true,"preferShorter":true}
 9 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.sanity.viewer","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[{"filter":"_id in path(\"**\")","permissions":["history","read"]},{"filter":"(_id in path(\"**\")) \u0026\u0026 (_id in path(\"drafts.**\") || _id in path(\"versions.**\"))","permissions":["history","read"]}],"members":["p1Pn6QGki"]}
10 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.public","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[{"filter":"_id in path(\"*\")","permissions":["read"]}],"members":["everyone"]}
11 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.sanity.developer","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[],"members":[]}
12 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.read","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[],"members":["p1Pn6QGki"]}
13 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.access-manager","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[],"members":[]}
14 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.sanity.editor","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[{"filter":"_id in path(\"**\")","permissions":["history","read","update","create"]},{"filter":"(_id in path(\"**\")) \u0026\u0026 (_id in path(\"drafts.**\") || _id in path(\"versions.**\"))","permissions":["history","read","update","create"]}],"members":[]}
15 | {"_createdAt":"2026-05-08T13:01:56Z","_id":"_.groups.blueprints-deployer","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[],"members":[]}
16 | {"_createdAt":"2026-05-26T02:39:27Z","_id":"e000ef54-28e2-4485-a22b-a87328e3a62b","_rev":"6gTM2oZAs211odP4IeUVqX","_type":"blog","_updatedAt":"2026-05-26T09:09:49Z","author":{"_ref":"99e53b64-b239-40a3-aeb9-21b3de3acfb0","_type":"reference"},"body":[{"_key":"697036ba1976","_type":"block","children":[{"_key":"32a3b831b9020","_type":"span","marks":[],"text":"The Paradigm Shift in Enterprise Security"}],"markDefs":[],"style":"h1"},{"_key":"19a142400dba","_type":"block","children":[{"_key":"f93992791b2b0","_type":"span","marks":[],"text":"For decades, the standard approach to corporate cybersecurity was the \"castle and moat\" model: defend the perimeter heavily, and trust everything inside. Today, with the rise of remote work, cloud infrastructure, and highly sophisticated cybercriminal syndicates, this model is dangerously obsolete. Once a threat actor breaches the perimeter, they have free rein."}],"markDefs":[],"style":"normal"},{"_key":"c83377ae9b92","_type":"block","children":[{"_key":"54582590fa5d0","_type":"span","marks":[],"text":"Enter "},{"_key":"54582590fa5d1","_type":"span","marks":["strong"],"text":"Zero Trust Architecture (ZTA)"},{"_key":"54582590fa5d2","_type":"span","marks":[],"text":". At Sisizathu Hub, we champion the core philosophy of Zero Trust: Never trust, always verify."}],"markDefs":[],"style":"normal"},{"_key":"9fdc9d7d07d5","_type":"block","children":[{"_key":"d90d2a5176ab0","_type":"span","marks":[],"text":"Why SMMEs Are Prime Targets"}],"markDefs":[],"style":"normal"},{"_key":"a1d3ed2497c6","_type":"block","children":[{"_key":"dc25032eec910","_type":"span","marks":[],"text":"There is a dangerous misconception that Small, Medium, and Micro Enterprises (SMMEs) are too small to be targeted by Advanced Persistent Threats (APTs). In reality, SMMEs are frequently targeted for two reasons:"}],"markDefs":[],"style":"normal"},{"_key":"9961b0bdaaa2","_type":"block","children":[{"_key":"6419201952130","_type":"span","marks":[],"text":"1. They often have less robust security postures than massive corporations."}],"markDefs":[],"style":"normal"},{"_key":"4afa689925e5","_type":"block","children":[{"_key":"b7555bc70b6f0","_type":"span","marks":[],"text":"2. They serve as highly effective \"stepping stones\" or supply-chain vulnerabilities to breach larger partner enterprises."}],"markDefs":[],"style":"normal"},{"_key":"879995b24153","_type":"block","children":[{"_key":"1c0a3731b6c40","_type":"span","marks":["strong"],"text":"The Core Pillars of Zero Trust"}],"markDefs":[],"style":"normal"},{"_key":"065e0c00bd8f","_type":"block","children":[{"_key":"1ca8c4ee30c60","_type":"span","marks":[],"text":"Implementing a Zero Trust framework involves shifting from a network-centric approach to an identity- and data-centric approach."}],"markDefs":[],"style":"normal"},{"_key":"61312483aac7","_type":"block","children":[{"_key":"f13e3c0153880","_type":"span","marks":[],"text":"1. Identity and Access Management (IAM)"}],"markDefs":[],"style":"h3"},{"_key":"341e0c504983","_type":"block","children":[{"_key":"59d7bf156b420","_type":"span","marks":[],"text":"Every user, whether a CEO or a temporary contractor, must be strictly authenticated. This involves Multi-Factor Authentication (MFA), biometric verification, and the principle of least privilege (PoLP), granting users access only to the data absolutely necessary for their specific roles."}],"markDefs":[],"style":"normal"},{"_key":"cf7ad020083f","_type":"block","children":[{"_key":"f4cea3ce15020","_type":"span","marks":[],"text":"2. Device Security and Compliance"}],"markDefs":[],"style":"h3"},{"_key":"e87efd3d0a87","_type":"block","children":[{"_key":"4cf14b817a790","_type":"span","marks":[],"text":"A compromised device is a gateway to the network. Zero Trust mandates that every device (corporate-owned or BYOD) is continuously monitored for health, compliance, and malware before it is granted access to enterprise applications."}],"markDefs":[],"style":"normal"},{"_key":"a01610fb6e07","_type":"block","children":[{"_key":"433b8cdd6ab30","_type":"span","marks":[],"text":"3. Micro-Segmentation"}],"markDefs":[],"style":"h3"},{"_key":"69a63b496a68","_type":"block","children":[{"_key":"753b2e31db8a0","_type":"span","marks":[],"text":"Instead of one large, open network, micro-segmentation divides the network into secure, isolated zones. If a breach occurs in the HR server, micro-segmentation ensures the attacker cannot move laterally into the financial databases."}],"markDefs":[],"style":"normal"},{"_key":"0713c317d51d","_type":"block","children":[{"_key":"4d3c3d1225e80","_type":"span","marks":["strong"],"text":"How Sisizathu Hub Secures Your Legacy"}],"markDefs":[],"style":"normal"},{"_key":"adc525203f3b","_type":"block","children":[{"_key":"b0c20557fdc20","_type":"span","marks":[],"text":"As a Managed Security Service Provider (MSSP), Sisizathu Hub doesn't just install antivirus software; we architect military-grade defensive ecosystems. We utilize AI-driven threat detection to monitor your networks 24/7/365, ensuring rapid incident response and strict adherence to POPIA and GDPR compliance."}],"markDefs":[],"style":"normal"},{"_key":"3eb610431dae","_type":"block","children":[{"_key":"b1020307add10","_type":"span","marks":[],"text":"Don't wait for a breach to realize the perimeter is dead. Transition to Zero Trust and ensure your enterprise remains impregnable."}],"markDefs":[],"style":"normal"}],"categories":[{"_key":"d6d3bd8223b8","_ref":"7ab6a476-6520-463d-99b6-5c1caf568b15","_type":"reference"}],"coverImage":{"_type":"customImage","alt":"Securing SMMEs in an Era of Advanced Persistent Threats","asset":{"_ref":"image-fa9fb518bdb70f769ac200adf09dcc9eba3a60bd-620x300-webp","_type":"reference"}},"excerpt":[{"_key":"cfa430630172","_type":"block","children":[{"_key":"d7e344eebefd0","_type":"span","marks":[],"text":"As cyber threats grow more sophisticated, perimeter-based security is no longer enough. Learn how implementing a Zero Trust Architecture can safeguard your SMME's digital assets against Advanced Persistent Threats (APTs) and internal vulnerabilities."}],"markDefs":[],"style":"normal"}],"publishedAt":"2026-05-17T23:39:00.000Z","slug":{"_type":"slug","current":"securing-smmes"},"title":"Securing SMMEs in an Era of Advanced Persistent Threats"}
17 | {"_createdAt":"2026-05-26T02:41:09Z","_id":"99e53b64-b239-40a3-aeb9-21b3de3acfb0","_rev":"ABrvN9p4HTT2BOyLeS8yiC","_type":"author","_updatedAt":"2026-05-26T09:54:23Z","bio":[{"_key":"9b07fb366f53","_type":"block","children":[{"_key":"faf96121f36e0","_type":"span","marks":[],"text":"The Sisizathu Hub Team is a multidisciplinary collective of elite software engineers, cybersecurity analysts, cloud architects, and digital strategists. We are united by a singular mission: to democratize enterprise-grade technology and empower SMMEs to compete on a global scale."}],"markDefs":[],"style":"normal"},{"_key":"1f57eae474df","_type":"block","children":[{"_key":"adab36aa2b8c0","_type":"span","marks":[],"text":"We do not believe in \"one-size-fits-all\" solutions. Instead, our team specializes in architecting highly scalable, bespoke digital ecosystems that map perfectly to our clients' unique operational DNA. Our combined expertise spans proactive Zero-Trust cybersecurity, high-availability cloud infrastructure, custom workflow automation, and precision commercial printing."}],"markDefs":[],"style":"normal"},{"_key":"2d046ce012da","_type":"block","children":[{"_key":"6a32d7c2ef3c0","_type":"span","marks":[],"text":"Operating under a strict \"Security by Design\" philosophy, we ensure that every line of code we write and every server we provision is hardened against modern threats. Whether we are defending networks against advanced persistent threats, engineering complex ERP platforms, or ensuring cross-medium brand consistency, the Sisizathu Hub Team is dedicated to future-proofing your enterprise and accelerating your digital transformation."}],"markDefs":[],"style":"normal"}],"name":"Sisizathu Hub Team","profileImage":{"_type":"customImage","alt":"Sisizathu Hub Team","asset":{"_ref":"image-bb85c78da02cc132446ef0cf060c942b1ceb37b5-512x512-png","_type":"reference"}},"slug":{"_type":"slug","current":"sisizathu-hub-team"}}
18 | {"_createdAt":"2026-05-26T02:54:28Z","_id":"551378eb-f5ee-4c47-88e4-6556975f1faf","_rev":"6gTM2oZAs211odP4IeU7pp","_type":"blog","_updatedAt":"2026-05-26T09:08:08Z","author":{"_ref":"99e53b64-b239-40a3-aeb9-21b3de3acfb0","_type":"reference"},"body":[{"_key":"d6f6e860a765","_type":"block","children":[{"_key":"b2108aae02310","_type":"span","marks":[],"text":"The Hidden Cost of \"One-Size-Fits-All\" Software"}],"markDefs":[],"style":"h1"},{"_key":"db57e5162183","_type":"block","children":[{"_key":"0b7ffb313b750","_type":"span","marks":[],"text":"When SMMEs begin scaling, the immediate instinct is to string together various off-the-shelf SaaS products, in the form of one application for HR, another for invoicing, a third for customer relationship management (CRM), and a patchwork of spreadsheets to bridge the gaps."}],"markDefs":[],"style":"normal"},{"_key":"fb3e0a046552","_type":"block","children":[{"_key":"4f12f985fb970","_type":"span","marks":[],"text":"While this works in the short term, it rapidly becomes a bottleneck. Data becomes siloed, subscription costs compound exponentially, and worst of all, your team is forced to change their workflow to accommodate the software's limitations."}],"markDefs":[],"style":"normal"},{"_key":"08fef0e6102b","_type":"block","children":[{"_key":"0a381b70b4aa0","_type":"span","marks":["strong"],"text":"The Bespoke Advantage"}],"markDefs":[],"style":"normal"},{"_key":"57552d137e75","_type":"block","children":[{"_key":"7794903b24990","_type":"span","marks":[],"text":"At Sisizathu Hub, we believe technology should bend to your business logic, not the other way around. Custom software development provides an ultimate competitive advantage by translating your exact operational needs into high-performance code."}],"markDefs":[],"style":"normal"},{"_key":"4f54e8908692","_type":"block","children":[{"_key":"552dd236f5d40","_type":"span","marks":[],"text":"Seamless Operational Automation"}],"markDefs":[],"style":"h3"},{"_key":"8030ffed9332","_type":"block","children":[{"_key":"d3cc58e436e10","_type":"span","marks":[],"text":"Imagine an ecosystem where your CRM automatically triggers invoicing protocols upon a closed deal, whilst simultaneously updating HR payroll targets and inventory databases. Custom ERP (Enterprise Resource Planning) solutions eliminate manual data entry, reducing human error and freeing your staff to focus on high-value, strategic tasks."}],"markDefs":[],"style":"normal"},{"_key":"443b17591c47","_type":"block","children":[{"_key":"87a5ada907d30","_type":"span","marks":[],"text":"Infinite Scalability"}],"markDefs":[],"style":"h3"},{"_key":"624d5c9ca1ed","_type":"block","children":[{"_key":"63108f786bbd0","_type":"span","marks":[],"text":"Boxed software often penalizes growth with exorbitant per-user licensing fees. A custom-built platform belongs entirely to you. Whether you scale from 10 to 10,000 employees, the core architecture—built on robust cloud frameworks—scales seamlessly without holding your operational budget hostage."}],"markDefs":[],"style":"normal"},{"_key":"a2cdce5df233","_type":"block","children":[{"_key":"d707751b0fc50","_type":"span","marks":[],"text":"Uncompromised Security and Integration"}],"markDefs":[],"style":"h3"},{"_key":"8f5e5dad6e73","_type":"block","children":[{"_key":"fbdc64f57e4c0","_type":"span","marks":[],"text":"Integrating multiple third-party apps creates dozens of potential vulnerability points. A bespoke ecosystem allows for deeply integrated, unified security protocols. Furthermore, using modern APIs, we can securely integrate your custom platform with essential external services (like payment gateways or national tax databases) without compromising your proprietary data."}],"markDefs":[],"style":"normal"},{"_key":"9c000de59551","_type":"block","children":[{"_key":"84ea8ed586910","_type":"span","marks":["strong"],"text":"The Sisizathu Methodology"}],"markDefs":[],"style":"normal"},{"_key":"f70b437d68ea","_type":"block","children":[{"_key":"36fe82dd68fd0","_type":"span","marks":[],"text":"We don't just write code; we engineer solutions. Our development lifecycle involves deep operational audits, agile prototyping, and rigorous stress-testing. By architecting scalable web and mobile applications, we ensure your business doesn't just survive the digital age, we make sure it dominates it."}],"markDefs":[],"style":"normal"}],"categories":[{"_key":"f90161a8133d","_ref":"76c1a08d-248c-4ef1-ada2-e65134dffa12","_type":"reference"}],"coverImage":{"_type":"customImage","alt":"How Bespoke Software Ecosystems Drive Exponential Growth","asset":{"_ref":"image-b63c6be9fdcc34e3512f2a89e48f21683fd04566-768x510-png","_type":"reference"}},"excerpt":[{"_key":"4c6b629b889b","_type":"block","children":[{"_key":"7da2775670ee0","_type":"span","marks":[],"text":"Off-the-shelf Software as a Service (SaaS) forces your business to adapt to the tool. Discover how custom-engineered software ecosystems align perfectly with your unique operations, automating workflows and unlocking unprecedented scalability."}],"markDefs":[],"style":"normal"}],"publishedAt":"2026-05-15T01:08:00.000Z","slug":{"_type":"slug","current":"bespoke-software-ecosystems-exponential-growth"},"title":"How Bespoke Software Ecosystems Drive Exponential Growth"}
19 | {"_createdAt":"2026-05-26T02:51:56Z","_id":"76c1a08d-248c-4ef1-ada2-e65134dffa12","_rev":"6gTM2oZAs211odP4IeXJJt","_type":"category","_updatedAt":"2026-05-26T09:20:55Z","coverImage":{"_type":"customImage","alt":"bespoke software","asset":{"_ref":"image-8ffb3f5d3fbdce6589dba7d04b9b2e4adfed9b7e-1000x500-webp","_type":"reference"}},"description":[{"_key":"43548eaf1c8b","_type":"block","children":[{"_key":"b7858b4106360","_type":"span","marks":[],"text":"True digital transformation cannot be achieved with restrictive, off-the-shelf software. This category encapsulates our bespoke engineering capabilities, where we translate complex business logic into high-performance code. From intuitive customer-facing mobile applications to complex internal ERPs and CRM systems, we build scalable software ecosystems. Our focus is on automating bottlenecks, eliminating data silos, and deploying custom architectures that bend to your operational needs rather than forcing your business to adapt to a predefined tool."}],"markDefs":[],"style":"normal"}],"slug":{"_type":"slug","current":"custom-software-development"},"title":"Custom Software Development / Digital Transformation"}
20 | {"_createdAt":"2026-05-26T03:08:44Z","_id":"dd3f69cd-4c81-4164-8231-c0c20e172831","_rev":"u4SPfG4EtNHvvP9Lxo28ql","_type":"blog","_updatedAt":"2026-05-26T09:14:22Z","author":{"_ref":"99e53b64-b239-40a3-aeb9-21b3de3acfb0","_type":"reference"},"body":[{"_key":"be886d93200d","_type":"block","children":[{"_key":"167b3e3619960","_type":"span","marks":[],"text":"The Tactile Advantage in a Digital Economy"}],"markDefs":[],"style":"h1"},{"_key":"0dc08d0fd03f","_type":"block","children":[{"_key":"8e0d1def0fa60","_type":"span","marks":[],"text":"At Sisizathu Hub, we spend our days architecting robust cloud networks, securing digital perimeters, and writing high-performance code. However, we acutely understand that a brand does not exist exclusively on a screen."}],"markDefs":[],"style":"normal"},{"_key":"37ffcdb82c4e","_type":"block","children":[{"_key":"8e8c7a29cb1b0","_type":"span","marks":[],"text":"Even with the most sophisticated digital presence, the physical representation of your enterprise carries undeniable psychological weight. A poorly printed corporate brochure, a pixelated banner, or a flimsy business card can instantly undermine the credibility of a million-dollar digital infrastructure. In modern business, high-grade physical collateral is not a relic of the past; it is a premium differentiator."}],"markDefs":[],"style":"normal"},{"_key":"e3e8c1823b09","_type":"block","children":[{"_key":"de0193f5f9eb0","_type":"span","marks":[],"text":"The Engineering of Cross-Platform Consistency"}],"markDefs":[],"style":"normal"},{"_key":"d3688d9036cc","_type":"block","children":[{"_key":"9ce8f991d4c60","_type":"span","marks":[],"text":"One of the greatest challenges scaling SMMEs face is maintaining brand integrity across different mediums. Transitioning a logo or marketing asset from the luminous RGB color space of digital displays to the subtractive CMYK domain of physical print often results in washed-out colors and visual disjointedness."}],"markDefs":[],"style":"normal"},{"_key":"b18f515131b1","_type":"block","children":[{"_key":"6eca952a09850","_type":"span","marks":[],"text":"We treat commercial printing with the same rigorous precision as our software engineering."}],"markDefs":[],"style":"normal"},{"_key":"022d35b301a5","_type":"block","children":[{"_key":"1b2d7a55d3f30","_type":"span","marks":[],"text":"1. Absolute Color Fidelity"}],"markDefs":[],"style":"h3"},{"_key":"f006ab6189e7","_type":"block","children":[{"_key":"eddb08a229b40","_type":"span","marks":[],"text":"We utilize advanced color calibration techniques to ensure that the electric cyan or modern indigo of your digital UI translates flawlessly to your physical marketing materials. Your brand identity remains unified, whether a client is viewing your custom web app or holding your executive summary."}],"markDefs":[],"style":"normal"},{"_key":"266dab11f921","_type":"block","children":[{"_key":"b9291ecd95df0","_type":"span","marks":[],"text":"2. High-Resolution Vector Scaling"}],"markDefs":[],"style":"h3"},{"_key":"d9fdec52ab3c","_type":"block","children":[{"_key":"33c4f4dba0080","_type":"span","marks":[],"text":"A logo that looks sharp on a mobile phone can become a blurred disaster when blown up for commercial banners or large-scale event signage. Our print infrastructure processes high-fidelity vector graphics, ensuring mathematically perfect scaling. Every line, font, and geometric edge is rendered with razor-sharp clarity."}],"markDefs":[],"style":"normal"},{"_key":"c9f83709d8e2","_type":"block","children":[{"_key":"b50db35d1e700","_type":"span","marks":[],"text":"3. Premium Substrates and Finishing"}],"markDefs":[],"style":"h3"},{"_key":"ecd68896e214","_type":"block","children":[{"_key":"396681249dd20","_type":"span","marks":[],"text":"The medium is the message. The tactile feedback of a heavy, matte-finished cardstock or a UV-coated corporate folder communicates authority and stability before the text is even read. We guide our clients through the selection of premium materials and structural finishes that align with their enterprise's specific market positioning."}],"markDefs":[],"style":"normal"},{"_key":"696a5c8d1ba5","_type":"block","children":[{"_key":"5413d4ee1f6c0","_type":"span","marks":[],"text":"The Sisizathu Hub Print Ecosystem"}],"markDefs":[],"style":"normal"},{"_key":"0a50f531a1b4","_type":"block","children":[{"_key":"26d6268670670","_type":"span","marks":[],"text":"We believe that physical branding should integrate seamlessly with your overall digital strategy. Our commercial printing service is designed to be the physical extension of your digital footprint."}],"markDefs":[],"style":"normal"},{"_key":"4febff56b81b","_type":"block","children":[{"_key":"78f4ab9749170","_type":"span","marks":[],"text":"From executive business cards and high-volume corporate reports to large-format commercial banners, Sisizathu Hub delivers uncompromising quality. We ensure your offline presence commands the exact same respect, authority, and professionalism as your digital architecture."}],"markDefs":[],"style":"normal"}],"categories":[{"_key":"6d96f84faa57","_ref":"e372e6bd-e3ca-491b-8b03-b90a26e289b6","_type":"reference"}],"coverImage":{"_type":"customImage","alt":"Commercial Printing","asset":{"_ref":"image-0438536e7825f5cf3f6baeb9283d39b0dfb19e9c-768x575-png","_type":"reference"}},"excerpt":[{"_key":"5dd38a2cc9a0","_type":"block","children":[{"_key":"37f73c9bcaac0","_type":"span","marks":[],"text":"In a hyper-digital economy, high-fidelity physical collateral remains a critical differentiator. Discover how applying enterprise-grade engineering standards to commercial printing ensures absolute brand consistency and leaves a commanding, tangible impact on your clients."}],"markDefs":[],"style":"normal"}],"publishedAt":"2026-05-19T21:18:00.000Z","slug":{"_type":"slug","current":"print-enterprise-corporate-identity"},"title":"Precision in Print: Elevating Corporate Identity with Enterprise-Grade Commercial Printing"}
21 | {"_createdAt":"2026-05-26T09:39:33Z","_id":"image-b191901a88e6b83a009f1190b91b4912b77e6890-1400x825-webp","_rev":"u4SPfG4EtNHvvP9Lxo7dm1","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:39:33Z","assetId":"b191901a88e6b83a009f1190b91b4912b77e6890","extension":"webp","metadata":{"_type":"sanity.imageMetadata","blurHash":"M9Q^H,%J~U%NP8?uJnouxDVy?tw}NMW.nN","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1.696969696969697,"height":825,"width":1400},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAMABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMECP/EAB8QAAIDAQABBQAAAAAAAAAAAAECAAMREgQhIkFRcf/EABUBAQEAAAAAAAAAAAAAAAAAAAED/8QAGBEBAQADAAAAAAAAAAAAAAAAAAERIUH/2gAMAwEAAhEDEQA/ANMX2uXNfB4+wYnx7j7iFbVPyZY9Ss/R3f2KHiVAMB1hOn1lJeIXSipy6AkYYQqrFaBV3BCFGX//2Q==","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#2c3c49","foreground":"#fff","population":0.01,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#0e4376","foreground":"#fff","population":0,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#a3bbce","foreground":"#000","population":0.29,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#a3bbce","foreground":"#000","population":0.29,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#c5dff8","foreground":"#000","population":0.19,"title":"#000"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#6c88a4","foreground":"#fff","population":0.01,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#1b81e3","foreground":"#fff","population":0,"title":"#fff"}},"thumbHash":"vOcBBID3iNhpiIedd5f8OX1uUA=="},"mimeType":"image/webp","originalFilename":"What_is_MSS_Ps_in_cybersecurity_2_1400x825_e36e4efefd.webp","path":"images/mmhckrk8/production/b191901a88e6b83a009f1190b91b4912b77e6890-1400x825.webp","sha1hash":"b191901a88e6b83a009f1190b91b4912b77e6890","size":30068,"uploadId":"Hq4K8qDGEwV5UXPr67DNH1FrYUBuvL1K","url":"https://cdn.sanity.io/images/mmhckrk8/production/b191901a88e6b83a009f1190b91b4912b77e6890-1400x825.webp"}
22 | {"_createdAt":"2026-05-26T09:45:14Z","_id":"image-bb85c78da02cc132446ef0cf060c942b1ceb37b5-512x512-png","_rev":"6gTM2oZAs211odP4IebaBV","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:45:14Z","assetId":"bb85c78da02cc132446ef0cf060c942b1ceb37b5","extension":"png","metadata":{"_type":"sanity.imageMetadata","blurHash":"eIHxT*~C000K9Y00W=bwR*-p0JIo?H-ptR-=nhnhWBIoEMI;xuxaaK","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1,"height":512,"width":512},"hasAlpha":true,"isOpaque":false,"lqip":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAE10lEQVR4nJWRW2zTVhjHWwqoY3tCTNrGLpq2iRc6OjFt2qSJSZN245nnSRua9jRtQyvSBAQYLc3NaWhIc5I2aQq9meY4zUpJQlvHTps2vUFKeklTx46TNA4pDQlpUy72mUy7SQhNjE/6yz4+xz/9vvOVlT1d5Vqt9gWAYa8albp9RqVyn01leMVms1XKe2XPWeUGheEloNZ93HRe/av+bG2j/nRto7FO/bNJiX2oPqZ+8bmgAIAdZpWu2lir1mKnzsycO1YjnDv2u4CdPH3TUFtfD+q1VeBHsON/mSGEyts1YA84rzl68WzdlOHEyQ398ZpHF44ff2Q4cbJkOFsXBHXYdxatZbd89pmmQAF2mZXYZ2alxtqhxTIDJoMYtAFpvNUseYFRbMMuCECjB6Be/ylQKHY9065J2fCeSampa1Fji15gus8QnSjjhkhwE2iu14FcLW33LZhh3lSPnQEq1TvovwwRQuU4jlfIgwCqBkezSlfsa2qSokQXEtwQcS4cTeLd6AqwSWbthQJQYV0Wjf4gfuRIxVbrT1W5QqHYZlE1vA+UulazSrfa0WgUJ7o7Jb7PgcJ4O3Jb26TWhiYRqHQrQImZm9Xq/fI/MhBt5Qmg/MFcr3/d2mD8o8Nki13FXeK0h5QS19yI6etHo32DyNXpFNtN1mgLdrHGqrn4Bo7jOwGY3CGHJMntT0DlBd1PvxwkAz+FJmbC0QVejIfj0rJ3DKWuBxET4qTp8XlxoJ+ad+L9p3q6vF9BSB+6coX8HMKhQwQxXO12B3bL1o9hCKFtuVzp7Xx+7Vz+bonP5x+IK/E70m33BMp4p1B8fhmNTyxKHncw1+v0T0FIeR0On0cOhLSbIPwYhNRHsvW/wGLxfvXGhti2UZJyxTVRzHNZKeek0R3XCOJucchHzSAIKQlC6gFB0BsQ0hsE4S8RhH/N6RwmIfR/Q5Jk5T/AimJm9cD6cra5JKyuFFbXpcJCEhWbneie9S8Un1hEpC+EoMMn9fSQEt49KOH4kOhwUCKE9EMIqWGHgzpss8lAeSg4XnE3QL67Rnv/3AiOxu9xSbEwy0vrLS60Zu1D/PgmkIC0iONDj5otLtFs7hW7uwYeyqYOB0UThO/bTUN5/AH37oek++v1q3jLmqc3XZiblwp8FhXHF9DaeASllwT5Dgv9/WMzly97JnRYB6/RdCYuXboWhJAehNBngND3CY6Hd5Yhktxe9PV/IAx4jFGCYCKQKAmhWelu9p6UTa5Ky2xGirO3pXCYZ65fn9JZLH2ntNqOAa2mg7RaXb9BSH1JEP6D7e3kHnkWZSiV2pUYGzt8w0MOXOvqK7m7rorRGxExm8mLC/NJMTASFmlqRhwaupns7R3pcRLUJYKgwr1O+tbg4ETtbGjhC5Zlq2Ox2Fssy1aWxePx15bmFn4JTc6Mj9BTK6PD07nYYjyXSWdzkblYbiwQygX807mx4VBmMhhmwqHo0tzsUno2HF2ORmKj8RjXnmDZRp5lv49EInsfAzmG+YFjWBPHsHae5VqTHG9PJZN2nuXtLMPamSXGzi6x9gTHt6b4RGsqkdh8xhPWBMe18LGYkWOYozzP7y2TNVMM82Y6ze8XBL5K4PkqnmEeR34XBGErfNWddHq/fE4Oz2/ub7V7QG4ZIVT5N/3LqRyosYbcAAAAAElFTkSuQmCC","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#462c24","foreground":"#fff","population":0,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#442420","foreground":"#fff","population":0,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#b56c7c","foreground":"#fff","population":1.11,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#bcbad4","foreground":"#000","population":0.01,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#f35274","foreground":"#fff","population":0.83,"title":"#fff"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#b56c7c","foreground":"#fff","population":1.11,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#fc548c","foreground":"#fff","population":0,"title":"#fff"}},"thumbHash":"7xeGDQI3mXVQu1epum9u+eRGCWSEZ4SJVg=="},"mimeType":"image/png","originalFilename":"operator.png","path":"images/mmhckrk8/production/bb85c78da02cc132446ef0cf060c942b1ceb37b5-512x512.png","sha1hash":"bb85c78da02cc132446ef0cf060c942b1ceb37b5","size":22837,"uploadId":"oGUl7znYuXqZdyWCbdDALmjPX84TreHA","url":"https://cdn.sanity.io/images/mmhckrk8/production/bb85c78da02cc132446ef0cf060c942b1ceb37b5-512x512.png"}
23 | {"_createdAt":"2026-05-26T08:14:35Z","_id":"80040985-0b95-4b70-b846-9e27525c7e04","_rev":"6gTM2oZAs211odP4IeGJKP","_type":"objective","_updatedAt":"2026-05-26T08:14:35Z","description":[{"_key":"1f97e8612d1b","_type":"block","children":[{"_key":"3fdd4f45b7a50","_type":"span","marks":[],"text":"Historically, military-grade cybersecurity and bespoke software ecosystems were luxuries reserved exclusively for Fortune 500 corporations. Our primary objective is to shatter this barrier. Sisizathu Hub aims to architect, package, and deliver elite, enterprise-level digital infrastructure at a scale and cost structure that directly empowers SMMEs to compete on a global stage."}],"markDefs":[],"style":"normal"}],"title":"Democratize Enterprise-Grade Technology"}
24 | {"_createdAt":"2026-05-26T08:17:02Z","_id":"1cb364e1-13f0-4137-8e2d-41c8fd6b3410","_rev":"ABrvN9p4HTT2BOyLeRx5ZY","_type":"objective","_updatedAt":"2026-05-26T08:17:02Z","description":[{"_key":"7d0fcc8ed971","_type":"block","children":[{"_key":"22eb0345dae70","_type":"span","marks":[],"text":"We view manual, repetitive administrative tasks as the enemy of innovation. Our objective is to thoroughly audit the operational workflows of our clients and replace human bottlenecks with custom-engineered software automation. By doing so, we free up human capital, allowing business owners and their teams to focus entirely on strategic growth, relationship building, and high-value decision-making."}],"markDefs":[],"style":"normal"}],"title":"Eradicate Operational Friction Through Automation"}
25 | {"_createdAt":"2026-05-26T08:17:58Z","_id":"48eac77a-e24e-45c9-9533-451adf262b9c","_rev":"ABrvN9p4HTT2BOyLeRxEbK","_type":"objective","_updatedAt":"2026-05-26T08:17:58Z","description":[{"_key":"2127314d1ea9","_type":"block","children":[{"_key":"5af21992ca780","_type":"span","marks":[],"text":"In a landscape where cyber threats are evolving exponentially, our objective is to ensure our clients never have to worry about data loss, ransomware, or downtime. We aim to build proactive, Zero-Trust digital fortresses and high-availability cloud environments that boast a 99.9% uptime, effectively bulletproofing the enterprises that trust us with their infrastructure."}],"markDefs":[],"style":"normal"},{"_key":"fa0d6b341f23","_type":"block","children":[{"_key":"1f2cf2b036950","_type":"span","marks":[],"text":"\n"}],"markDefs":[],"style":"normal"}],"title":"Establish Absolute Digital Resilience"}
26 | {"_createdAt":"2026-05-26T08:21:45Z","_id":"e1f5576c-e1fe-49c5-af34-2f159e259be1","_rev":"u4SPfG4EtNHvvP9LxnnuTf","_type":"value","_updatedAt":"2026-05-26T08:21:45Z","description":[{"_key":"b1207e6c5a6d","_type":"block","children":[{"_key":"48a96966ec950","_type":"span","marks":[],"text":"We recognize that when our systems go down, our clients lose money. Therefore, we hold ourselves to the highest standard of accountability and reliability. We value transparency, rapid incident response, and proactive maintenance. We take full ownership of the digital assets we manage, treating our clients' infrastructure with the exact same critical care as our own."}],"markDefs":[],"style":"normal"}],"title":"Absolute Accountability (The 99.9% Standard)"}
27 | {"_createdAt":"2026-05-26T08:20:24Z","_id":"bd428861-f031-4b83-9fe4-1a58ff517c99","_rev":"u4SPfG4EtNHvvP9LxnndxJ","_type":"value","_updatedAt":"2026-05-26T08:20:24Z","description":[{"_key":"f39ae4a36542","_type":"block","children":[{"_key":"8c3f4bf75f060","_type":"span","marks":[],"text":"We reject the \"one-size-fits-all\" mentality. We believe that true technological power comes from alignment. We value the meticulous, tailored engineering of solutions that map perfectly to a client’s unique operational DNA. If it is not custom-fit, it is a compromise, and we do not do compromises"}],"markDefs":[],"style":"normal"}],"title":"Precision Engineering (Bespoke Excellence)"}
28 | {"_createdAt":"2026-05-26T09:07:46Z","_id":"image-b63c6be9fdcc34e3512f2a89e48f21683fd04566-768x510-png","_rev":"6gTM2oZAs211odP4IeU1mD","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:07:46Z","assetId":"b63c6be9fdcc34e3512f2a89e48f21683fd04566","extension":"png","metadata":{"_type":"sanity.imageMetadata","blurHash":"V16Rim4:rUE3$yF%xu?vRjxv0j%0ES?GNLrobHrpNGs+","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1.5058823529411764,"height":510,"width":768},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAANCAIAAAAmMtkJAAAACXBIWXMAAAsTAAALEwEAmpwYAAACYUlEQVR4nE3N2W6bQBSAYR4iThwMGMaYZdiGWZgBw2CzBWM7serEUStVven7P0PlJK0q/RffxVkU3LwFm2cLPxmo15Pub182/sPngJH0Npu8/NnOJmVFRwsPetJpcfuZHrcG6g3U6R/+WP6C8REgo8sPgI7KEnVONnni6PLDOtubqLfwEGyeYXFcos5MO4dPNh2NpAV4gMXJ5RMsTrR58/OjYtMnPrzL089i/JHU5xUZHL7n/ZU03wDubDqk9TkqT2baOmxk7QXV56y/Dq+/ye6imKiNq2faXhL5sqaDEe9sNqD6JdwcTNTYpE+qU1BMS7QDuIvKo5/vYXEgzcXle0WF5SKQWigXoVT9jQpLC+287GlNeiOqQdr4fHRor0fSiLcO61e4NeJ6Gdd6UCmaL0DI7TgzQ6F6+aOXA7RNygPkT3pYLqPKpe0q3WqwMGMJxeDSJmJlIStICgWEjHEsyzRlxIDZ3OUB76fXX/X0ZsUbM9qEovdYo0Ph4Fp0Z1yNcltez5Uoc8WALMQpYQgirHnswclcutsdrqJ9McJCg9whtZ3Khc9BUhE5RaILaZ4VuYu4Ml9T1aWaRx8dem+ThzWz4iouRj/rVE8sfLHGtZVUjy43ozIQvUt2GhSqy+cOuy1rvjCC4tHNZitybxMb1ZvhFcvjwhcrJDfDJZUH7XZlK/fvpD5qUDysb5+UhxXWfb4MC9VhM5DOQGojWU9Xtj0tvMxO5e7wfrObrdO6OX5n25PqshlAM5Aqd2Yys9A9QDMruTNvzW28hELzsnuA5jY2g/yfl0GuudkMoDszvjOTP59Kmf/utqKTAAAAAElFTkSuQmCC","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#1c293a","foreground":"#fff","population":18.04,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#946414","foreground":"#fff","population":0,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#1c293a","foreground":"#fff","population":18.04,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#bec2cd","foreground":"#000","population":0.12,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#fcd464","foreground":"#000","population":0,"title":"#000"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#687584","foreground":"#fff","population":2.58,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#cd9e2e","foreground":"#000","population":0.55,"title":"#fff"}},"thumbHash":"TOcBDYBkhmyffFmDl2d3gadwcglH"},"mimeType":"image/png","originalFilename":"bespoke-software-development-vs-off-the-shelf-software-768x510.png","path":"images/mmhckrk8/production/b63c6be9fdcc34e3512f2a89e48f21683fd04566-768x510.png","sha1hash":"b63c6be9fdcc34e3512f2a89e48f21683fd04566","size":195632,"uploadId":"xLsKKOoK647Gn9oRwtQbaceq4C3gekKY","url":"https://cdn.sanity.io/images/mmhckrk8/production/b63c6be9fdcc34e3512f2a89e48f21683fd04566-768x510.png"}
29 | {"_createdAt":"2026-05-26T09:09:19Z","_id":"image-fa9fb518bdb70f769ac200adf09dcc9eba3a60bd-620x300-webp","_rev":"ABrvN9p4HTT2BOyLeS3F0O","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:09:19Z","assetId":"fa9fb518bdb70f769ac200adf09dcc9eba3a60bd","extension":"webp","metadata":{"_type":"sanity.imageMetadata","blurHash":"M88qt54T4T?d%MDgo$%MRnaj4T-?x^IARP","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":2.066666666666667,"height":300,"width":620},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAKABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAcBAwb/xAAiEAABBAEEAgMAAAAAAAAAAAABAAIEEQMFBhIhEyIxQVH/xAAXAQADAQAAAAAAAAAAAAAAAAADBAUG/8QAGxEAAgEFAAAAAAAAAAAAAAAAAAEDAgQREjH/2gAMAwEAAhEDEQA/AEDpscyJDWNqya7TZibSinRWy85w8uPEta7u/wBS02uA7VMAcAQT8Fa+HlyeKW3yP4jJQF9BaGFcAXNTTIlaXDjZQz2ydA2HUhUEkk2ftCY1RPcjyf/Z","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#362544","foreground":"#fff","population":0.12,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#0c337a","foreground":"#fff","population":0.03,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#36529d","foreground":"#fff","population":10.5,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#7b72ac","foreground":"#fff","population":1.38,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#7fa8da","foreground":"#000","population":1.49,"title":"#fff"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#6166a9","foreground":"#fff","population":3.69,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#36529d","foreground":"#fff","population":10.5,"title":"#fff"}},"thumbHash":"FPYJE4QwioeFiEiZn3n4qYc="},"mimeType":"image/webp","originalFilename":"AdobeStock_308697506-2.webp","path":"images/mmhckrk8/production/fa9fb518bdb70f769ac200adf09dcc9eba3a60bd-620x300.webp","sha1hash":"fa9fb518bdb70f769ac200adf09dcc9eba3a60bd","size":26516,"uploadId":"B12Q5XoNzz56KUrYOwQl031iVK33RISw","url":"https://cdn.sanity.io/images/mmhckrk8/production/fa9fb518bdb70f769ac200adf09dcc9eba3a60bd-620x300.webp"}
30 | {"_createdAt":"2026-05-26T09:11:51Z","_id":"image-020c2486bd54f9ba8d72a22d8ec98eb0e2332ec9-1000x667-jpg","_rev":"6gTM2oZAs211odP4IeUzTN","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:11:51Z","assetId":"020c2486bd54f9ba8d72a22d8ec98eb0e2332ec9","extension":"jpg","metadata":{"_type":"sanity.imageMetadata","blurHash":"VUDAQ3?w-:%Lxa?c%Mxtt7s:ROV?WBa#t7R,WEkDj[j@","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1.4992503748125936,"height":667,"width":1000},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAANABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAUGB//EACQQAAIBAwMDBQAAAAAAAAAAAAEDAgAEEQUGISJBURITMWFx/8QAFgEBAQEAAAAAAAAAAAAAAAAAAwQF/8QAFxEBAQEBAAAAAAAAAAAAAAAAAQACEf/aAAwDAQACEQMRAD8AtN/P055dNq4NiMjk9/NZWx1rM+0m3VBmPTExGM/ZNI9S3fePe5TVLkJEjOTxS5+pdSyERBlAA9RPPmtQ1kzwonKvWq7e4lGBESfk5we9FTaLmQWOM/poohkv/9k=","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#314457","foreground":"#fff","population":2.37,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#234375","foreground":"#fff","population":0.13,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#5373a1","foreground":"#fff","population":5.48,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#9eb8d3","foreground":"#000","population":3.08,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#c9e49a","foreground":"#000","population":0.52,"title":"#000"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#5373a1","foreground":"#fff","population":5.48,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#c2e75f","foreground":"#000","population":0.12,"title":"#000"}},"thumbHash":"3dYJDYK/iYiuiXhkh3iIdfWnW3/H"},"mimeType":"image/jpeg","originalFilename":"High-Availability-in-Cloud-Computing.jpg","path":"images/mmhckrk8/production/020c2486bd54f9ba8d72a22d8ec98eb0e2332ec9-1000x667.jpg","sha1hash":"020c2486bd54f9ba8d72a22d8ec98eb0e2332ec9","size":583741,"uploadId":"j9QnhvPAvpjMoc7B0fimmmQhePolFoLO","url":"https://cdn.sanity.io/images/mmhckrk8/production/020c2486bd54f9ba8d72a22d8ec98eb0e2332ec9-1000x667.jpg"}
31 | {"_createdAt":"2026-05-26T09:14:10Z","_id":"image-0438536e7825f5cf3f6baeb9283d39b0dfb19e9c-768x575-png","_rev":"6gTM2oZAs211odP4IeVelx","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:14:10Z","assetId":"0438536e7825f5cf3f6baeb9283d39b0dfb19e9c","extension":"png","metadata":{"_type":"sanity.imageMetadata","blurHash":"VWFOcO}:wgi_e.lA9}EMS6S2%2oLs+jGe.Rjf6xZoJs.","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1.3356521739130436,"height":575,"width":768},"hasAlpha":true,"isOpaque":false,"lqip":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAPCAYAAADkmO9VAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAEWklEQVR4nBXOSVBTBwAG4HcRiGEJilkgDgFDiEgEQgmCaCIjqCgQRZYAYcvGIwlQ8mIWQhbUB1lUkggK7sWpVbtNHUcvPfTWmU6np57b6a2d6XQ6re+1nZf3d7x+p4+IhZf/iC4H30VCISYaDjPXr64yyfg6Q9NrzBLlZ8YmLIzJPMNYZl2M3bnI2JwLjG1ugbGQbmbaMceYrQ5mdMrCeDxuZvfeOkMsegN/kwvB/+Y9IS62usplNlLcnc00l0lvcGvxBLcSiXH+4Arn8QU4rz/IhaKr3ErsOucLRbkFys9ZnfPcuJXkAkEv9/nuLY7oHCDZtkEfd2EmwgejNJ/NJPg7myl+e+sG//Bemn98P83v3LnFp5LvPcu/+vJT/u2b1/yLly/4zO1NftEX4gen3bzHv8y/er7FE8d6SVZ1lsrpx8Pw0wkk0knEE9eRSYawfdOPzaQX8VUPwgE/sqkkvvrkMd5+8QwfP3mE+PoNWJ0+6C+SuGz14WY2A8LsDLMtfVTuwowPsVQM63EaqfA6HtEreJb2YjvpRSTggm9pHldDQUR8HqxQS/BTAdgdFHoGSBzWT0PV5cJJcwTEUoBmDRcXcwPjdtD+SSRmp5CYnMNdtx1P10hkr7ngso2BclkQj3jgtE5gdHAYVosLJrMb7d1TKG8eRckHNuw3UCBCVyi2d8CeGxocRcrdjx3HeWTMvUjbLmFjeRSUux9dBh0unTPAT5owN3EZA71GDA1N4WyfBerWYZQeGUKh1oaSE14QTwPn2CtTxpxjxIiU8zx2PWfwyN2Nhx4jstERzEwY0KRRQVtfi9PHtTh1TAtdkw7alm5Uay5AVN0DgfIShE12FHVcAfEjfYh9Pt+QC4914Oq0HttzHdh1tuPFh6dw13MGg2ebUaeqRmO9GtqjaigOyiGTVUJerUOZwgBBeScKqvuxt9GOwnYviN9uyNjvojW5BwstiNn1WLedwn2yFc8c9chMatDXXgtlpRw11QqolArIpGJIJBVQ1jajtr4TcnUXRIffDx0QtlEg/syWsz9tNeZe0wbQs91YHuvDTUs37s624JpZg/NtKtQrq6BUVEIqlqBUJIJELEOlog4q9XHUaHogaRhBoZaEQOcBwdw+wP6+U5f7IX0aH3mMoE1GrA33ID3biaC5DQatCuqqSqgPKSGVlKOwsBjFRaUoLimHaL8GZQe7IKozQdhEQtC8BILNith3W+W5X3da8e3GRTxx9SNh6gQ93YGly604fqQK8gNiyGVySCUVKCwqRV5+Mfbki5EnqIWgTA+hagTCRhKCpgUQTLqE/Se7L8dsK/DLth7fpIaxGzFigzqJ1fEGTLbJoauSQCGVQVImQ3GRGHn5EuzJP4g9e9UoOHACwtoR7G0gUdDgBvHuVjHLZkpy/97eh7926vDzZyP4/o0dXz84g5fzamwZpXCdqIDukBziUhmKhBUQCBTIF9QgT6iBQKpH0WEThEdnUaCZw/87h2u5iDXragAAAABJRU5ErkJggg==","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#594331","foreground":"#fff","population":1.31,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#0e346c","foreground":"#fff","population":7.17,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#0e346c","foreground":"#fff","population":7.17,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#c3a891","foreground":"#000","population":4.68,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#dfdc68","foreground":"#000","population":1.06,"title":"#000"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#7e7a78","foreground":"#fff","population":6.95,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#ea9218","foreground":"#000","population":7.07,"title":"#fff"}},"thumbHash":"VxiKNIgPnmVPhHpo+FeDbzQ4MwOICIiAAA=="},"mimeType":"image/png","originalFilename":"Types-of-Commercial-Printing-New-York-01-768x575.png","path":"images/mmhckrk8/production/0438536e7825f5cf3f6baeb9283d39b0dfb19e9c-768x575.png","sha1hash":"0438536e7825f5cf3f6baeb9283d39b0dfb19e9c","size":608037,"uploadId":"u1rZ1lnWJ5F3TlpYRFh6hJLPtMAly2JT","url":"https://cdn.sanity.io/images/mmhckrk8/production/0438536e7825f5cf3f6baeb9283d39b0dfb19e9c-768x575.png"}
32 | {"_createdAt":"2026-05-26T09:16:58Z","_id":"image-9a588cba7252a09624149c9f39336e3b5f6ebae0-1000x600-jpg","_rev":"6gTM2oZAs211odP4IeWGIv","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:16:58Z","assetId":"9a588cba7252a09624149c9f39336e3b5f6ebae0","extension":"jpg","metadata":{"_type":"sanity.imageMetadata","blurHash":"M-Gd4}WYtmxat8~WWCsRt6n$?bWVemoLad","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1.6666666666666667,"height":600,"width":1000},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAMABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAQGB//EACMQAAEEAgAGAwAAAAAAAAAAAAIBAwQFABEGBwgSITETFEH/xAAWAQEBAQAAAAAAAAAAAAAAAAAFBAb/xAAgEQABAwQCAwAAAAAAAAAAAAABAgMSAAQFESExQYHw/9oADAMBAAIRAxEAPwCq4+5xBEmfTjEbG/SAmyLE6rqAcjti3a1joNiqD8uveTFpQV1lIR+Wx3vImkLelTEmuF60lVHAcMd+iPaY69ZLkEICY/d1l7bItxLjhVLz1r0K2mu5qMz4oyWYyo0a7Hz+YZmkOO1EjgywPa2PhEwyxOOZ0JDmjl5i5kYq4r//2Q==","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#604a40","foreground":"#fff","population":0.01,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#144c7c","foreground":"#fff","population":0,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#f0f6f7","foreground":"#000","population":12.5,"title":"#000"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#f0f6f7","foreground":"#000","population":12.5,"title":"#000"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#55ccf4","foreground":"#000","population":0.02,"title":"#fff"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#498a9d","foreground":"#fff","population":0.18,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#0ab1ed","foreground":"#fff","population":0.06,"title":"#fff"}},"thumbHash":"ZJYRHIa3mId/h3d9hoYVf2bydw=="},"mimeType":"image/jpeg","originalFilename":"sta-je-web-hosting.jpg","path":"images/mmhckrk8/production/9a588cba7252a09624149c9f39336e3b5f6ebae0-1000x600.jpg","sha1hash":"9a588cba7252a09624149c9f39336e3b5f6ebae0","size":189039,"uploadId":"4NAKPD1u3xzFSDXIuRnsLB3YlZndvhgq","url":"https://cdn.sanity.io/images/mmhckrk8/production/9a588cba7252a09624149c9f39336e3b5f6ebae0-1000x600.jpg"}
33 | {"_createdAt":"2026-05-26T09:15:44Z","_id":"image-518e2c10611f2cb08cdbb6559f9a985e636a7005-580x370-jpg","_rev":"ABrvN9p4HTT2BOyLeS4048","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:15:44Z","assetId":"518e2c10611f2cb08cdbb6559f9a985e636a7005","extension":"jpg","metadata":{"_type":"sanity.imageMetadata","blurHash":"VXJ[9h~o9E%MD$IUNEW-ROV?9FNHS5Mys;%3j_Rks=kE","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1.5675675675675675,"height":370,"width":580},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAANABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAYDBAUH/8QAJRAAAQMDAwMFAAAAAAAAAAAAAQIDBAAFEQYSIQciMUFRYXGh/8QAFgEBAQEAAAAAAAAAAAAAAAAAAwEC/8QAHBEAAgICAwAAAAAAAAAAAAAAAQIAAxEhEjFR/9oADAMBAAIRAxEAPwBl0hofT+mYjqmIJU+WdzjzvJ2HyDUMGx224W26rEEN2qPlSQACfc9vpWcx1Xkz7aphdpjt7YSiS24RuP1il9PWecvTs6NHs8OM4hrh1CjknxkjHNHTXxUKd493NMcdGcS1bHiSb7IctDKRDzhPGPyiqk6WqXKckOJAW6d6gngZPxRSFyTIFE//2Q==","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#282d54","foreground":"#fff","population":0.83,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#2c941c","foreground":"#fff","population":0.41,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#c69531","foreground":"#000","population":5.9,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#a8b7c6","foreground":"#000","population":1.92,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#fcf7ec","foreground":"#000","population":0.41,"title":"#000"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#918544","foreground":"#fff","population":0.45,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#c69531","foreground":"#000","population":5.9,"title":"#fff"}},"thumbHash":"IQgOFIIPK6ZWZ5ZiZ4i/qchK9Q=="},"mimeType":"image/jpeg","originalFilename":"Des_Moines_Commercial_Printing-Nov-18-2021-03-48-47-46-AM.jpg","path":"images/mmhckrk8/production/518e2c10611f2cb08cdbb6559f9a985e636a7005-580x370.jpg","sha1hash":"518e2c10611f2cb08cdbb6559f9a985e636a7005","size":44467,"uploadId":"0OKTFc9oaegZxJz02DTOS3fjB24woqWF","url":"https://cdn.sanity.io/images/mmhckrk8/production/518e2c10611f2cb08cdbb6559f9a985e636a7005-580x370.jpg"}
34 | {"_createdAt":"2026-05-26T03:10:17Z","_id":"e372e6bd-e3ca-491b-8b03-b90a26e289b6","_rev":"u4SPfG4EtNHvvP9Lxo2jaf","_type":"category","_updatedAt":"2026-05-26T09:16:06Z","coverImage":{"_type":"customImage","alt":"Commercial Printing / Brand Infrastructure","asset":{"_ref":"image-518e2c10611f2cb08cdbb6559f9a985e636a7005-580x370-jpg","_type":"reference"}},"description":[{"_key":"7472174cea9c","_type":"block","children":[{"_key":"801cccd0a7520","_type":"span","marks":[],"text":"In an increasingly digital world, high-fidelity physical collateral serves as a premium, tactile differentiator. This category bridges the gap between digital excellence and physical reality. We apply our rigorous engineering standards to commercial printing, ensuring absolute color calibration and vector sharpness from screen to substrate. From large-format commercial banners to premium executive stationary, we ensure your physical brand infrastructure commands the same authority, consistency, and professional weight as your digital ecosystem."}],"markDefs":[],"style":"normal"}],"slug":{"_type":"slug","current":"commercial-printing-brand-infrastructure"},"title":"Commercial Printing / Brand Infrastructure"}
35 | {"_createdAt":"2026-05-26T09:20:22Z","_id":"image-8ffb3f5d3fbdce6589dba7d04b9b2e4adfed9b7e-1000x500-webp","_rev":"u4SPfG4EtNHvvP9Lxo40Lt","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:20:22Z","assetId":"8ffb3f5d3fbdce6589dba7d04b9b2e4adfed9b7e","extension":"webp","metadata":{"_type":"sanity.imageMetadata","blurHash":"M86RvgQkIVosWHIeWVxSt9ad%QjWM^ohR*","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":2,"height":500,"width":1000},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAKABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAUEBgf/xAAgEAACAgEDBQAAAAAAAAAAAAABAgADEQQhMQUTQVFx/8QAFgEBAQEAAAAAAAAAAAAAAAAABQQG/8QAGxEAAwACAwAAAAAAAAAAAAAAAAECAyERElH/2gAMAwEAAhEDEQA/AML0RYEYGY9o1V1VSMcBW2II8RX0UnvDc8y2IqlN1B+iaGLpaTJ869F60mxQy5wfcJKyRxCKxC6oLrNXOj//2Q==","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#1e1c38","foreground":"#fff","population":0.81,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#083777","foreground":"#fff","population":0.16,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#c8b8cd","foreground":"#000","population":2.87,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#c8b8cd","foreground":"#000","population":2.87,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#4bb3d1","foreground":"#000","population":1.23,"title":"#fff"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#494d98","foreground":"#fff","population":0.45,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#3e71bf","foreground":"#fff","population":2.34,"title":"#fff"}},"thumbHash":"0eUFFIRQh4d3l4d7hodvdPWIhw=="},"mimeType":"image/webp","originalFilename":"Benefits-of-Bespoke-Software.webp","path":"images/mmhckrk8/production/8ffb3f5d3fbdce6589dba7d04b9b2e4adfed9b7e-1000x500.webp","sha1hash":"8ffb3f5d3fbdce6589dba7d04b9b2e4adfed9b7e","size":54780,"uploadId":"SxtCkBjeTS9GahNm7HUbOrv2RB4RyL8W","url":"https://cdn.sanity.io/images/mmhckrk8/production/8ffb3f5d3fbdce6589dba7d04b9b2e4adfed9b7e-1000x500.webp"}
36 | {"_createdAt":"2026-05-26T09:21:48Z","_id":"image-f87a1c1d10dcd241ad9317eaa9d9af47e7dfa72e-1280x720-jpg","_rev":"u4SPfG4EtNHvvP9Lxo4HTf","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:21:48Z","assetId":"f87a1c1d10dcd241ad9317eaa9d9af47e7dfa72e","extension":"jpg","metadata":{"_type":"sanity.imageMetadata","blurHash":"M36+Cut:00H=tRMtxaROMbx^4TRQyDxqV@","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1.7777777777777777,"height":720,"width":1280},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAUDBAYH/8QAHRAAAgIDAQEBAAAAAAAAAAAAAQIDEQAEBSExgf/EABYBAQEBAAAAAAAAAAAAAAAAAAQDBf/EABkRAQEBAQEBAAAAAAAAAAAAAAERADECYf/aAAwDAQACEQMRAD8A5Zw+ZrCbWZ0DxuaN+C8u9bk6svQmXVARAx8J8H7iLn3JrhHJZbuifmPJEVNEKooDNgPM5hFW3ZzZ5cSykeYZHtyOZ2tjhhlLzWD7v//Z","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#323d5e","foreground":"#fff","population":6.35,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#042c8e","foreground":"#fff","population":0.01,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#323d5e","foreground":"#fff","population":6.35,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#7a83a3","foreground":"#fff","population":0.21,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#7db0e2","foreground":"#000","population":1.44,"title":"#fff"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#6485a9","foreground":"#fff","population":0.13,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#4f81c2","foreground":"#fff","population":4.19,"title":"#fff"}},"thumbHash":"ktYFDIIIdmmUZ5hwiHbVjD+t+Q=="},"mimeType":"image/jpeg","originalFilename":"cybersecurity_NicoElNino-AlamyStockPhoto.jpg","path":"images/mmhckrk8/production/f87a1c1d10dcd241ad9317eaa9d9af47e7dfa72e-1280x720.jpg","sha1hash":"f87a1c1d10dcd241ad9317eaa9d9af47e7dfa72e","size":96081,"uploadId":"aC9NiQUVouwMpK7brS6SBYP4IK314kb0","url":"https://cdn.sanity.io/images/mmhckrk8/production/f87a1c1d10dcd241ad9317eaa9d9af47e7dfa72e-1280x720.jpg"}
37 | {"_createdAt":"2026-05-26T08:10:42Z","_id":"f94c9746-8455-467a-8db7-0fddef7c542a","_rev":"u4SPfG4EtNHvvP9Lxo4vul","_type":"activity","_updatedAt":"2026-05-26T09:25:37Z","body":[{"_key":"8be668fd013e","_type":"block","children":[{"_key":"cd852d599d690","_type":"span","marks":["strong"],"text":"Tangible Brand Authority"},{"_key":"cd852d599d691","_type":"span","marks":[],"text":"\nYour physical assets should echo the sophistication of your digital presence. We bring algorithmic precision to the commercial printing press."}],"markDefs":[],"style":"normal"},{"_key":"8ad247091a86","_type":"block","children":[{"_key":"70e69395fc340","_type":"span","marks":["strong"],"text":"Cross-Medium Color Calibration:"},{"_key":"70e69395fc341","_type":"span","marks":[],"text":" Utilizing advanced color-matching technology to ensure the exact hex codes of your digital UI translate perfectly to CMYK print."}],"markDefs":[],"style":"normal"},{"_key":"d4525357545a","_type":"block","children":[{"_key":"228a0ce2c9720","_type":"span","marks":["strong"],"text":"High-Volume Corporate Assets:"},{"_key":"228a0ce2c9721","_type":"span","marks":[],"text":" From annual reports and executive brochures to high-durability outdoor commercial banners."}],"markDefs":[],"style":"normal"},{"_key":"c303d2ac67eb","_type":"block","children":[{"_key":"5672d893f50a0","_type":"span","marks":["strong"],"text":"Premium Material Selection:"},{"_key":"5672d893f50a1","_type":"span","marks":[],"text":" Consulting on and providing access to elite substrates and finishes (UV coating, embossing, matte cardstocks) to ensure your physical collateral leaves a commanding tactile impression."}],"markDefs":[],"style":"normal"}],"coverImage":{"_type":"customImage","alt":"Precision Commercial Print Engineering","asset":{"_ref":"image-5beac27ad0dc22c20373dc0b930a867620bb0bc1-724x328-jpg","_type":"reference"}},"description":[{"_key":"269fb5248142","_type":"block","children":[{"_key":"030983bd5bef0","_type":"span","marks":[],"text":"High-fidelity commercial printing and physical branding infrastructure, maintaining pixel-perfect corporate identity across all offline mediums."}],"markDefs":[],"style":"normal"}],"slug":{"_type":"slug","current":"precision-commercial-print-engineering"},"title":"Precision Commercial Print Engineering"}
38 | {"_createdAt":"2026-05-26T09:25:31Z","_id":"image-5beac27ad0dc22c20373dc0b930a867620bb0bc1-724x328-jpg","_rev":"6gTM2oZAs211odP4IeY2O5","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:25:31Z","assetId":"5beac27ad0dc22c20373dc0b930a867620bb0bc1","extension":"jpg","metadata":{"_type":"sanity.imageMetadata","blurHash":"MKIq}x~pn#^*E2R*bxtS%M%No#njV@M{xt","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":2.207317073170732,"height":328,"width":724},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAJABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAABgAFB//EACUQAAEEAQIFBQAAAAAAAAAAAAEAAgMEBgUxERITIXI1NjdRgf/EABQBAQAAAAAAAAAAAAAAAAAAAAP/xAAaEQACAgMAAAAAAAAAAAAAAAAAAgEREiJB/9oADAMBAAIRAxEAPwBfkkI1SF0kdl0tqFvCIDdxWFGXmm6vrPSrW4jziTdxH1wG5SrE/WZfBD6nyHZ8kSxmu3RGpWqDnGSXqkGsTttx3Oq48xLI+xB2UmGce47P4pIGf//Z","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#63443a","foreground":"#fff","population":4.62,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#6a5b19","foreground":"#fff","population":0,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#ac9064","foreground":"#fff","population":6.89,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#c7beb1","foreground":"#000","population":1.51,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#6d97bb","foreground":"#fff","population":0.06,"title":"#fff"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#ac9064","foreground":"#fff","population":6.89,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#957f24","foreground":"#fff","population":2.2,"title":"#fff"}},"thumbHash":"YwgKC4B/XHmHqYp3qwekSkA="},"mimeType":"image/jpeg","originalFilename":"GettyImages-179225493-1-e1744389789525.jpg","path":"images/mmhckrk8/production/5beac27ad0dc22c20373dc0b930a867620bb0bc1-724x328.jpg","sha1hash":"5beac27ad0dc22c20373dc0b930a867620bb0bc1","size":55199,"uploadId":"H8dpUtoJggrY2FT9qeHo6Zv2u3XlfUV4","url":"https://cdn.sanity.io/images/mmhckrk8/production/5beac27ad0dc22c20373dc0b930a867620bb0bc1-724x328.jpg"}
39 | {"_createdAt":"2026-05-26T08:09:41Z","_id":"0d605712-0917-4e8e-8ef3-f603d1ef88a8","_rev":"ABrvN9p4HTT2BOyLeS5Hve","_type":"activity","_updatedAt":"2026-05-26T09:28:02Z","body":[{"_key":"24dc0fc890fd","_type":"block","children":[{"_key":"df7e0f4ed2c50","_type":"span","marks":["strong"],"text":"Code as a Competitive Advantage"},{"_key":"df7e0f4ed2c51","_type":"span","marks":[],"text":"\nOff-the-shelf software stifles growth by forcing your team into rigid workflows. We engineer custom web, mobile, and desktop applications that act as the ultimate growth engine for your enterprise."}],"markDefs":[],"style":"normal"},{"_key":"76264a93dd98","_type":"block","children":[{"_key":"1d4ac9ff46a80","_type":"span","marks":["strong"],"text":"Unified ERP \u0026 CRM Systems:"},{"_key":"1d4ac9ff46a81","_type":"span","marks":[],"text":" We build centralized hubs for your data, seamlessly connecting payroll, invoicing, human resources, and customer relations."}],"markDefs":[],"style":"normal"},{"_key":"792fb0a27ca5","_type":"block","children":[{"_key":"c15432cb78300","_type":"span","marks":["strong"],"text":"API Integrations:"},{"_key":"c15432cb78301","_type":"span","marks":[],"text":" Connecting your bespoke software with essential external gateways (e.g., payment processors, government tax portals) securely and efficiently."}],"markDefs":[],"style":"normal"},{"_key":"bc1879b0577a","_type":"block","children":[{"_key":"a422648add530","_type":"span","marks":["strong"],"text":"Workflow Automation:"},{"_key":"a422648add531","_type":"span","marks":[],"text":" Eliminating human error and reducing administrative overhead by programming your repetitive daily operations into autonomous background tasks."}],"markDefs":[],"style":"normal"}],"coverImage":{"_type":"customImage","alt":"End-to-end custom software development, replacing fragmented SaaS tools with unified, highly automated enterprise ecosystems.","asset":{"_ref":"image-855b57ee40636e5f277401d8d3b1eb288c8e332c-768x512-jpg","_type":"reference"}},"description":[{"_key":"5bd8c993a769","_type":"block","children":[{"_key":"731837fffe390","_type":"span","marks":[],"text":"End-to-end custom software development, replacing fragmented SaaS tools with unified, highly automated enterprise ecosystems."}],"markDefs":[],"style":"normal"}],"slug":{"_type":"slug","current":"bespoke-software-and-business-automation"},"title":"Bespoke Software \u0026 Business Automation"}
40 | {"_createdAt":"2026-05-26T09:27:51Z","_id":"image-855b57ee40636e5f277401d8d3b1eb288c8e332c-768x512-jpg","_rev":"6gTM2oZAs211odP4IeYWg9","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:27:51Z","assetId":"855b57ee40636e5f277401d8d3b1eb288c8e332c","extension":"jpg","metadata":{"_type":"sanity.imageMetadata","blurHash":"VWP%P5RS~C.PsEs=r_jHO7Su$mScO8wOo3?GXfIWrfn,","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1.5,"height":512,"width":768},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAANABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAUBAwQH/8QAIRAAAgEEAgIDAAAAAAAAAAAAAQIDAAQRMQUGBxIhQVH/xAAVAQEBAAAAAAAAAAAAAAAAAAADBP/EAB0RAAEFAAMBAAAAAAAAAAAAAAEAAgMRITFBUWH/2gAMAwEAAhEDEQA/AO6d0lv7axim4+cxEOA2B+6rL1q75o24ivlEjiUq0h3ip8rzycX1xbmFvYidFKnRBNM+tkzW7RhigOGzvYq8lzocAoHntHIJJMGAVvvxOAMDeaKthswqY92Pz90UBcE1r//Z","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#954e67","foreground":"#fff","population":0.02,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#0d305a","foreground":"#fff","population":0.05,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#ede9e2","foreground":"#000","population":0.25,"title":"#000"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#ede9e2","foreground":"#000","population":0.25,"title":"#000"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#73fad5","foreground":"#000","population":0.02,"title":"#000"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#5d749e","foreground":"#fff","population":0.19,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#833cec","foreground":"#fff","population":0.09,"title":"#fff"}},"thumbHash":"N/cJFYL1jFWIZ4d6lrhYivRluL/8"},"mimeType":"image/jpeg","originalFilename":"Bespoke-Software-768x512.jpg","path":"images/mmhckrk8/production/855b57ee40636e5f277401d8d3b1eb288c8e332c-768x512.jpg","sha1hash":"855b57ee40636e5f277401d8d3b1eb288c8e332c","size":31401,"uploadId":"qdTFFPouCTbPlXZGqCDASFg5uXaymZLA","url":"https://cdn.sanity.io/images/mmhckrk8/production/855b57ee40636e5f277401d8d3b1eb288c8e332c-768x512.jpg"}
41 | {"_createdAt":"2026-05-26T09:31:15Z","_id":"image-b29acad7dd7a075f1f64fbbcfad242554f97ba7d-4000x2693-jpg","_rev":"ABrvN9p4HTT2BOyLeS5bCq","_type":"sanity.imageAsset","_updatedAt":"2026-05-26T09:31:15Z","assetId":"b29acad7dd7a075f1f64fbbcfad242554f97ba7d","extension":"jpg","metadata":{"_type":"sanity.imageMetadata","blurHash":"VORyvrt7~ptQD*%MjuM{WBx[-:WVIVoLt6M|j[%MjZM{","dimensions":{"_type":"sanity.imageDimensions","aspectRatio":1.4853323431117713,"height":2693,"width":4000},"hasAlpha":false,"isOpaque":true,"lqip":"data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAUGAgj/xAAiEAACAQMEAgMAAAAAAAAAAAABAgMABBEFBhJBExQxYXH/xAAVAQEBAAAAAAAAAAAAAAAAAAABA//EABgRAAMBAQAAAAAAAAAAAAAAAAABEgIx/9oADAMBAAIRAxEAPwDpjUpY4YzK8crlelpZp+opPKQ8LEFsAxtyx+07v7f27Ce3LtH5EK81+RnsVMbO2PY7auHuLa5u55pBhjLJkH7xVcxLroNFXGylF4g4x3RWmxmipCf/2Q==","palette":{"_type":"sanity.imagePalette","darkMuted":{"_type":"sanity.imagePaletteSwatch","background":"#3f3f3f","foreground":"#fff","population":0.31,"title":"#fff"},"darkVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#0e63a2","foreground":"#fff","population":0.35,"title":"#fff"},"dominant":{"_type":"sanity.imagePaletteSwatch","background":"#7e7193","foreground":"#fff","population":0.75,"title":"#fff"},"lightMuted":{"_type":"sanity.imagePaletteSwatch","background":"#bbadcc","foreground":"#000","population":0.44,"title":"#fff"},"lightVibrant":{"_type":"sanity.imagePaletteSwatch","background":"#9edff4","foreground":"#000","population":0.1,"title":"#000"},"muted":{"_type":"sanity.imagePaletteSwatch","background":"#7e7193","foreground":"#fff","population":0.75,"title":"#fff"},"vibrant":{"_type":"sanity.imagePaletteSwatch","background":"#1d7ed4","foreground":"#fff","population":0.08,"title":"#fff"}},"thumbHash":"+/cFDYD4SJeJdYp6hkioifd6uxn4"},"mimeType":"image/jpeg","originalFilename":"66b6309be5387edecbcb48ea_66b62fbec2221366230026e7_Infographics20DevOps20Scalable20Resilient%20Systems-02.jpeg","path":"images/mmhckrk8/production/b29acad7dd7a075f1f64fbbcfad242554f97ba7d-4000x2693.jpg","sha1hash":"b29acad7dd7a075f1f64fbbcfad242554f97ba7d","size":518124,"uploadId":"bXnTe77lSIb0mLkn8ES9MtQkMEIY5Rd8","url":"https://cdn.sanity.io/images/mmhckrk8/production/b29acad7dd7a075f1f64fbbcfad242554f97ba7d-4000x2693.jpg"}
42 | {"_createdAt":"2026-05-26T08:08:20Z","_id":"53385541-46c6-475f-8cac-265f6007f164","_rev":"u4SPfG4EtNHvvP9Lxo67FD","_type":"activity","_updatedAt":"2026-05-26T09:31:25Z","body":[{"_key":"0ff930cb6f3c","_type":"block","children":[{"_key":"ebc743ca2d6a0","_type":"span","marks":["strong"],"text":"Architecting for Infinite Scale"},{"_key":"ebc743ca2d6a1","_type":"span","marks":[],"text":"\nDowntime is the enemy of revenue. Through our Cloud-Native Engineering pillar, we design, deploy, and manage enterprise-grade server architectures tailored for the specific load requirements of growing businesses."}],"markDefs":[],"style":"normal"},{"_key":"cdf363bd32c9","_type":"block","children":[{"_key":"96fcaf9a96e80","_type":"span","marks":["strong"],"text":"High-Availability Hosting:"},{"_key":"96fcaf9a96e81","_type":"span","marks":[],"text":" Utilizing load balancers and redundant server clusters to ensure that a single point of hardware failure never takes your operations offline."}],"markDefs":[],"style":"normal"},{"_key":"9c892dbffa81","_type":"block","children":[{"_key":"67a2397f13810","_type":"span","marks":["strong"],"text":"DevOps \u0026 CI/CD:"},{"_key":"67a2397f13811","_type":"span","marks":[],"text":" We implement Continuous Integration and Continuous Deployment pipelines, allowing your custom software to receive seamless, zero-downtime updates."}],"markDefs":[],"style":"normal"},{"_key":"a63d249b3c9b","_type":"block","children":[{"_key":"0eab577b374b0","_type":"span","marks":["strong"],"text":"Automated Disaster Recovery:"},{"_key":"0eab577b374b1","_type":"span","marks":[],"text":" Geographically distributed daily backups and rapid-restore protocols guarantee business continuity even in the face of catastrophic physical events."}],"markDefs":[],"style":"normal"}],"coverImage":{"_type":"customImage","alt":"devops","asset":{"_ref":"image-b29acad7dd7a075f1f64fbbcfad242554f97ba7d-4000x2693-jpg","_type":"reference"}},"description":[{"_key":"3cd99ece51e9","_type":"block","children":[{"_key":"bd0453fd0da60","_type":"span","marks":[],"text":"High-availability web hosting, cloud migration, and automated deployment pipelines ensuring 99.9% uptime and infinite scalability."}],"markDefs":[],"style":"normal"}],"slug":{"_type":"slug","current":"cloud-native-infrastructure-and-devops"},"title":"Cloud-Native Infrastructure \u0026 DevOps"}
43 | {"_createdAt":"2026-05-26T08:07:04Z","_id":"7215d926-06d6-433a-8f15-0e31ce2e1d23","_rev":"u4SPfG4EtNHvvP9Lxo7tSv","_type":"activity","_updatedAt":"2026-05-26T09:41:03Z","body":[{"_key":"89f4ff32e42b","_type":"block","children":[{"_key":"56c79a6ce8e10","_type":"span","marks":["strong"],"text":"The Ultimate Defensive Posture"},{"_key":"56c79a6ce8e11","_type":"span","marks":[],"text":"\nCyber threats against SMMEs are no longer amateur attempts; they are orchestrated by sophisticated syndicates. Our Managed Security Service Provider (MSSP) pillar shifts your defense from reactive to predictive."}],"markDefs":[],"style":"normal"},{"_key":"b0df83e880b8","_type":"block","children":[{"_key":"97c415c4dbfa0","_type":"span","marks":["strong"],"text":"AI-Powered Threat Detection:"},{"_key":"97c415c4dbfa1","_type":"span","marks":[],"text":" We utilize machine learning algorithms to establish a baseline of your network's normal behavior, instantly flagging and isolating anomalies before data exfiltration can occur."}],"markDefs":[],"style":"normal"},{"_key":"cdf85d606882","_type":"block","children":[{"_key":"155a30efb7010","_type":"span","marks":["strong"],"text":"Zero-Trust Identity Management:"},{"_key":"155a30efb7011","_type":"span","marks":[],"text":" Implementing strict Multi-Factor Authentication (MFA) and least-privilege access to ensure compromised credentials do not equal a compromised network."}],"markDefs":[],"style":"normal"},{"_key":"ae6dd2c79800","_type":"block","children":[{"_key":"64647100835f0","_type":"span","marks":["strong"],"text":"Compliance \u0026 Auditing:"},{"_key":"64647100835f1","_type":"span","marks":[],"text":" Continuous stress-testing and automated reporting to keep your enterprise strictly compliant with GDPR, POPIA, and international data security standards."}],"markDefs":[],"style":"normal"}],"coverImage":{"_type":"customImage","alt":"Managed Security \u0026 Zero-Trust Threat Intelligence (MSSP)","asset":{"_ref":"image-b191901a88e6b83a009f1190b91b4912b77e6890-1400x825-webp","_type":"reference"}},"description":[{"_key":"172907db5db7","_type":"block","children":[{"_key":"0ebbb554c6790","_type":"span","marks":[],"text":"Military-grade, predictive cybersecurity solutions providing 24/7 endpoint protection, threat hunting, and identity management for SMMEs."}],"markDefs":[],"style":"normal"}],"slug":{"_type":"slug","current":"managed-security-zero-trust-intelligence"},"title":"Managed Security \u0026 Zero-Trust Threat Intelligence (MSSP)"}
44 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.sanity.contributor","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[],"members":[]}
45 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.create-session","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[],"members":[]}
46 | {"_createdAt":"2026-04-27T09:44:47Z","_id":"_.groups.administrator","_rev":"xZAGWJpy1qfnqCEXP6T4Se","_type":"system.group","_updatedAt":"2026-10-06T23:28:56Z","grants":[{"filter":"_id in path(\"**\")","permissions":["history","read","update","create"]},{"filter":"(_id in path(\"**\")) \u0026\u0026 (_id in path(\"drafts.**\") || _id in path(\"versions.**\"))","permissions":["history","read","update","create"]}],"members":["pb9EH7rKa"]}
```
## `studio/components/SidebarList.js`
```
 1 | import S from "@sanity/desk-tool/structure-builder";
 2 | import { MdStar } from "react-icons/md";
 3 | 
 4 | function SidebarList() {
 5 |   return S.list()
 6 |     .title("Sisizathu Hub")
 7 |     .items([
 8 |       S.listItem()
 9 |         .title("Spotlight")
10 |         .id("spotlightItems")
11 |         .icon(MdStar)
12 |         .child(S.editor().schemaType("spotlight").documentId("spotlightItems")),
13 |       ...S.documentTypeListItems().filter(
14 |         (item) => item.getId() !== "spotlight",
15 |       ),
16 |     ]);
17 | }
18 | 
19 | export default SidebarList;
```
## `studio/config/@sanity/data-aspects.json`
```
1 | {
2 |   "listOptions": {}
3 | }
```
## `studio/config/@sanity/default-layout.json`
```
1 | {
2 |   "toolSwitcher": {
3 |     "order": [],
4 |     "hidden": []
5 |   }
6 | }
```
## `studio/config/@sanity/default-login.json`
```
1 | {
2 |   "providers": {
3 |     "mode": "append",
4 |     "redirectOnSingle": false,
5 |     "entries": []
6 |   }
7 | }
```
## `studio/config/@sanity/form-builder.json`
```
1 | {
2 |   "images": {
3 |     "directUploads": true
4 |   }
5 | }
```
## `studio/package.json`
```
 1 | {
 2 |   "name": "react-js-fullstack-web-app",
 3 |   "private": true,
 4 |   "version": "1.0.0",
 5 |   "description": "",
 6 |   "main": "package.json",
 7 |   "author": "Christian Simbarashe",
 8 |   "license": "UNLICENSED",
 9 |   "scripts": {
10 |     "start": "sanity start",
11 |     "build": "sanity build"
12 |   },
13 |   "keywords": [
14 |     "Sisizathu Hub",
15 |     "software",
16 |     "technology",
17 |     "website hosting"
18 |   ],
19 |   "dependencies": {
20 |     "@sanity/base": "^2.25.4",
21 |     "@sanity/code-input": "^2.27.0",
22 |     "@sanity/core": "^2.25.0",
23 |     "@sanity/default-layout": "^2.25.4",
24 |     "@sanity/default-login": "^2.24.1",
25 |     "@sanity/desk-tool": "^2.25.4",
26 |     "@sanity/vision": "^2.25.4",
27 |     "date-fns": "^2.28.0",
28 |     "prop-types": "^15.7",
29 |     "react": "^17.0",
30 |     "react-dom": "^17.0",
31 |     "react-icons": "^4.3.1",
32 |     "styled-components": "^5.2.0"
33 |   },
34 |   "devDependencies": {
35 |     "dotenv": "^16.0.0"
36 |   }
37 | }
```
## `studio/sanity.json`
```
 1 | {
 2 |   "root": true,
 3 |   "api": {
 4 |     "projectId": "mmhckrk8",
 5 |     "dataset": "production"
 6 |   },
 7 |   "project": {
 8 |     "name": "SisizathuHub"
 9 |   },
10 |   "plugins": [
11 |     "@sanity/base",
12 |     "@sanity/default-layout",
13 |     "@sanity/default-login",
14 |     "@sanity/desk-tool",
15 |     "@sanity/code-input"
16 |   ],
17 |   "env": {
18 |     "development": {
19 |       "plugins": ["@sanity/vision"]
20 |     }
21 |   },
22 |   "parts": [
23 |     {
24 |       "name": "part:@sanity/base/schema",
25 |       "path": "./schemas/schema"
26 |     },
27 |     {
28 |       "name": "part:@sanity/desk-tool/structure",
29 |       "path": "./components/SidebarList"
30 |     }
31 |   ]
32 | }
```
## `studio/schemas/documents/author.js`
```
 1 | import { FcBusinessman } from 'react-icons/fc';
 2 | 
 3 | export default {
 4 |   name: 'author',
 5 |   title: 'Author',
 6 |   type: 'document',
 7 |   icon: FcBusinessman,
 8 |   fields: [
 9 |     {
10 |       name: 'name',
11 |       title: 'Name',
12 |       type: 'string',
13 |     },
14 |     {
15 |       name: 'slug',
16 |       title: 'Tag',
17 |       type: 'slug',
18 |       options: {
19 |         source: 'name',
20 |         maxLength: 96,
21 |       },
22 |     },
23 |     {
24 |       name: 'profileImage',
25 |       title: 'Profile Image',
26 |       type: 'customImage',
27 |     },
28 |     {
29 |       name: 'bio',
30 |       title: 'Bio',
31 |       type: 'normalText',
32 |     },
33 |   ],
34 |   preview: {
35 |     select: {
36 |       title: 'name',
37 |       image: 'profileImage',
38 |       slug: 'slug',
39 |     },
40 |     prepare({ title, image, slug }) {
41 |       return {
42 |         title,
43 |         media: image,
44 |         subtitle: slug.current,
45 |       };
46 |     },
47 |   },
48 | };
```
## `studio/schemas/documents/blog.js`
```
 1 | import { format } from 'date-fns';
 2 | import { GiNotebook } from 'react-icons/gi';
 3 | 
 4 | export default {
 5 |   title: 'Post',
 6 |   name: 'blog', // name is the id, which we use to reference this object in code
 7 |   type: 'document',
 8 |   icon: GiNotebook,
 9 |   fields: [
10 |     {
11 |       title: 'Name',
12 |       name: 'title',
13 |       type: 'string',
14 |     },
15 |     {
16 |       title: 'Tag',
17 |       name: 'slug',
18 |       type: 'slug',
19 |       options: {
20 |         source: 'title',
21 |         maxLength: 96,
22 |       },
23 |     },
24 |     {
25 |       title: 'Published At',
26 |       name: 'publishedAt',
27 |       type: 'datetime', // datetime is a custom type in sanity
28 |     },
29 |     {
30 |       title: 'Category',
31 |       name: 'categories',
32 |       type: 'array',
33 |       of: [
34 |         {
35 |           type: 'reference',
36 |           to: [{ type: 'category' }],
37 |         },
38 |       ],
39 |     },
40 |     {
41 |       title: 'Author',
42 |       name: 'author',
43 |       type: 'reference',
44 |       to: [{ type: 'author' }],
45 |     },
46 |     {
47 |       title: 'Cover Image',
48 |       name: 'coverImage',
49 |       type: 'customImage',
50 |     },
51 |     {
52 |       title: 'Excerpt',
53 |       name: 'excerpt',
54 |       type: 'normalText',
55 |       description: 'Overview',
56 |     },
57 |     {
58 |       title: 'Activity Description',
59 |       name: 'body',
60 |       type: 'richText',
61 |     },
62 |   ],
63 |   preview: {
64 |     // customizing blog preview
65 |     select: {
66 |       // selecting which field I want to show on the preview, and preparing them (destructuring the props selected inside preview)
67 |       image: 'coverImage',
68 |       title: 'title',
69 |       publishedAt: 'publishedAt',
70 |     },
71 |     prepare({ image, title, publishedAt }) {
72 |       return {
73 |         title,
74 |         media: image,
75 |         subtitle: publishedAt
76 |           ? format(new Date(publishedAt), 'p, dd/MM/yyy')
77 |           : '',
78 |       };
79 |     },
80 |   },
81 | };
```
## `studio/schemas/documents/category.js`
```
 1 | import { MdCategory } from 'react-icons/md';
 2 | 
 3 | export default {
 4 |   name: 'category',
 5 |   title: 'Category',
 6 |   type: 'document',
 7 |   icon: MdCategory,
 8 |   fields: [
 9 |     {
10 |       name: 'title',
11 |       title: 'Title',
12 |       type: 'string',
13 |     },
14 |     {
15 |       name: 'slug',
16 |       title: 'Tag',
17 |       type: 'slug',
18 |       options: {
19 |         source: 'title',
20 |         maxLength: 96,
21 |       },
22 |     },
23 |     {
24 |       name: 'coverImage',
25 |       title: 'Cover Image',
26 |       type: 'customImage',
27 |     },
28 |     {
29 |       name: 'description',
30 |       title: 'Description',
31 |       type: 'richText',
32 |     },
33 |   ],
34 |   preview: {
35 |     select: {
36 |       title: 'title',
37 |       image: 'coverImage',
38 |       slug: 'slug',
39 |     },
40 |     prepare({ title, image, slug }) {
41 |       return {
42 |         title,
43 |         media: image,
44 |         subtitle: slug.current,
45 |       };
46 |     },
47 |   },
48 | };
```
## `studio/schemas/documents/objective.js`
```
 1 | import { FcComboChart } from 'react-icons/fc';
 2 | 
 3 | export default {
 4 |   name: 'objective',
 5 |   title: 'Objective',
 6 |   type: 'document',
 7 |   icon: FcComboChart,
 8 |   fields: [
 9 |     {
10 |       name: 'title',
11 |       title: 'Title',
12 |       type: 'string',
13 |     },
14 |     {
15 |       name: 'description',
16 |       title: 'Description',
17 |       type: 'richText',
18 |     },
19 |   ],
20 |   preview: {
21 |     select: {
22 |       title: 'title',
23 |     },
24 |     prepare({ title }) {
25 |       return {
26 |         title,
27 |         subtitle: 'objectives',
28 |       };
29 |     },
30 |   },
31 | };
```
## `studio/schemas/documents/publication.js`
```
 1 | import { FcLibrary } from 'react-icons/fc';
 2 | 
 3 | export default {
 4 |   name: 'publication',
 5 |   title: 'Publication & Books',
 6 |   type: 'document',
 7 |   icon: FcLibrary,
 8 |   fields: [
 9 |     { name: 'title', title: 'Book/Series Title', type: 'string' },
10 |     { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
11 |     {
12 |       name: 'author',
13 |       title: 'Author/Team',
14 |       type: 'reference',
15 |       to: [{ type: 'author' }],
16 |     },
17 |     { name: 'coverImage', title: 'Book Cover', type: 'customImage' },
18 |     {
19 |       name: 'targetAudience',
20 |       title: 'Target Audience',
21 |       type: 'string',
22 |       description: 'e.g., Policymakers, Primary Students, General Public',
23 |     },
24 |     { name: 'description', title: 'Synopsis', type: 'richText' },
25 |     {
26 |       name: 'documentUpload',
27 |       title: 'Document Upload (PDF, Word, etc.)',
28 |       type: 'file',
29 |       options: {
30 |         storeOriginalFilename: true, 
31 |       },
32 |     },
33 |   ],
34 | };
```
## `studio/schemas/documents/service.js`
```
 1 | import { FcServices } from 'react-icons/fc';
 2 | 
 3 | export default {
 4 |   name: 'activity', // Keeping 'activity' prevents breaking existing Gatsby GraphQL queries
 5 |   title: 'Service / R&D Pillar', // Changes how it looks in Sanity Studio
 6 |   type: 'document',
 7 |   icon: FcServices,
 8 |   fields: [
 9 |     { name: 'title', title: 'Service Name', type: 'string' },
10 |     {
11 |       name: 'slug',
12 |       title: 'URL Slug',
13 |       type: 'slug',
14 |       options: { source: 'title', maxLength: 96 },
15 |     },
16 |     { name: 'coverImage', title: 'Cover Image', type: 'customImage' },
17 |     { name: 'description', title: 'Short Description', type: 'normalText' },
18 |     { name: 'body', title: 'Full Service Details', type: 'richText' }, // Added richText for deep dives
19 |   ],
20 |   preview: {
21 |     select: {
22 |       title: 'title',
23 |       image: 'coverImage',
24 |       slug: 'slug',
25 |     },
26 |     prepare({ title, image, slug }) {
27 |       return {
28 |         title,
29 |         media: image,
30 |         subtitle: slug.current,
31 |       };
32 |     },
33 |   },
34 | };
```
## `studio/schemas/documents/spotlight.js`
```
 1 | import { FcRating } from "react-icons/fc";
 2 | 
 3 | export default {
 4 |   name: "spotlight",
 5 |   title: "Spotlight",
 6 |   type: "document",
 7 |   icon: FcRating,
 8 |   fields: [
 9 |     {
10 |       title: "Title",
11 |       name: "title",
12 |       type: "string",
13 |     },
14 |     {
15 |       name: "blogs",
16 |       title: "Featured Publications & News",
17 |       type: "array",
18 |       of: [
19 |         {
20 |           type: "reference",
21 |           to: [{ type: "blog" }, { type: "publication" }],
22 |         },
23 |       ],
24 |       validation: (Rule) => [
25 |         Rule.error("Every entry should be unique").unique(),
26 |         Rule.required().error("At least one entry is required"),
27 |       ],
28 |     },
29 |     {
30 |       name: "activity",
31 |       title: "Core R&D Services",
32 |       type: "array",
33 |       of: [
34 |         {
35 |           type: "reference",
36 |           to: [{ type: "activity" }],
37 |         },
38 |       ],
39 |       validation: (Rule) => [
40 |         Rule.error("Every Item should be unique").unique(),
41 |         Rule.required().error("At least one item is required"),
42 |       ],
43 |     },
44 |   ],
45 | };
```
## `studio/schemas/documents/value.js`
```
 1 | import { FcIdea } from 'react-icons/fc';
 2 | 
 3 | export default {
 4 |   name: 'value',
 5 |   title: 'Value',
 6 |   type: 'document',
 7 |   icon: FcIdea,
 8 |   fields: [
 9 |     {
10 |       name: 'title',
11 |       title: 'Title',
12 |       type: 'string',
13 |     },
14 |     {
15 |       name: 'description',
16 |       title: 'Description',
17 |       type: 'richText',
18 |     },
19 |   ],
20 |   preview: {
21 |     select: {
22 |       title: 'title',
23 |     },
24 |     prepare({ title }) {
25 |       return {
26 |         title,
27 |         subtitle: 'values',
28 |       };
29 |     },
30 |   },
31 | };
```
## `studio/schemas/objects/customImage.js`
```
 1 | import React from 'react';
 2 | import { MdImage } from 'react-icons/md';
 3 | 
 4 | export default {
 5 |   name: 'customImage',
 6 |   title: 'Image',
 7 |   type: 'image',
 8 |   icon: MdImage,
 9 |   options: {
10 |     hotspot: true,
11 |   },
12 |   fields: [
13 |     {
14 |       title: 'Alt Text',
15 |       name: 'alt',
16 |       type: 'string',
17 |       validation: (Rule) => Rule.error("Alt text can't be empty").required(),
18 |       options: {
19 |         isHighlighted: true,
20 |       },
21 |     },
22 |   ],
23 |   preview: {
24 |     select: {
25 |       imageUrl: 'asset.url',
26 |       alt: 'alt',
27 |     },
28 |     prepare(selection) {
29 |       const { imageUrl, alt } = selection;
30 |       return {
31 |         imageUrl,
32 |         alt,
33 |         media: () => <img src={imageUrl} alt={alt} className="custom-image" />, // added a prepare function to the preview object. This function returns a modified media property, which renders an image with the specified src, alt, and a CSS class of "custom-image", essentially ensuring that the generated HTML for the image includes that class name. Once the HTML is rendered in your frontend application, the CSS styles targeting that class name will apply to the images
34 |       };
35 |     },
36 |   },
37 | };
```
## `studio/schemas/objects/normalText.js`
```
 1 | export default {
 2 |   title: 'Normal Text',
 3 |   name: 'normalText',
 4 |   type: 'array',
 5 |   of: [
 6 |     // of, here, will the the document we want to see inside the array
 7 |     {
 8 |       title: 'Block',
 9 |       type: 'block', // possibly block type here is named after the html tag
10 |       styles: [{ title: 'Normal', value: 'normal' }],
11 |       lists: [],
12 |       marks: {
13 |         decorators: [
14 |           { title: 'Bolden', value: 'strong' },
15 |           { title: 'Italicize', value: 'em' },
16 |         ],
17 |         annotations: [],
18 |       },
19 |     },
20 |   ],
21 | };
```
## `studio/schemas/objects/richText.js`
```
 1 | export default {
 2 |   title: 'Rich Text',
 3 |   name: 'richText',
 4 |   type: 'array',
 5 |   of: [
 6 |     {
 7 |       type: 'block',
 8 |       title: 'Block',
 9 |       styles: [
10 |         { title: 'Normal', value: 'normal' },
11 |         { title: 'H1', value: 'h1' },
12 |         { title: 'H3', value: 'h3' },
13 |       ],
14 |       lists: [
15 |         { title: 'Bullet List', value: 'bullet' },
16 |         { title: 'Numbered List', value: 'number' },
17 |       ],
18 |       marks: {
19 |         decorators: [
20 |           { title: 'Bolden', value: 'strong' },
21 |           { title: 'Italicize', value: 'em' },
22 |         ],
23 |         annotations: [
24 |           {
25 |             title: 'Create link',
26 |             name: 'link',
27 |             type: 'object',
28 |             fields: [
29 |               {
30 |                 title: 'Link URL',
31 |                 name: 'href',
32 |                 type: 'url',
33 |               },
34 |               {
35 |                 title: 'Additional Notes (Optional)',
36 |                 name: 'note',
37 |                 type: 'string',
38 |               },
39 |             ],
40 |           },
41 |         ],
42 |       },
43 |     },
44 |     {
45 |       type: 'customImage',
46 |     },
47 |   ],
48 | };
```
## `studio/schemas/schema.js`
```
 1 | /* eslint-disable */
 2 | import createSchema from "part:@sanity/base/schema-creator";
 3 | import schemaTypes from "all:part:@sanity/base/schema-type";
 4 | /* eslint-enable */
 5 | 
 6 | // import document schemas/
 7 | import blog from "./documents/blog";
 8 | import category from "./documents/category";
 9 | import author from "./documents/author";
10 | import service from "./documents/service";
11 | import publication from "./documents/publication";
12 | import spotlight from "./documents/spotlight";
13 | import objective from "./documents/objective";
14 | import value from "./documents/value";
15 | 
16 | // import object
17 | import richText from "./objects/richText";
18 | import normalText from "./objects/normalText";
19 | import customImage from "./objects/customImage";
20 | 
21 | export default createSchema({
22 |   name: "default",
23 |   types: schemaTypes.concat([
24 |     // document schemas
25 |     blog,
26 |     category,
27 |     author,
28 |     service,
29 |     publication,
30 |     spotlight,
31 |     objective,
32 |     value,
33 | 
34 |     // object schemas
35 |     normalText,
36 |     richText,
37 |     customImage,
38 |   ]),
39 | });
```
## `studio/tsconfig.json`
```
1 | {
2 |   // Note: This config is only used to help editors like VS Code understand/resolve
3 |   // parts, the actual transpilation is done by babel. Any compiler configuration in
4 |   // here will be ignored.
5 |   "include": ["./node_modules/@sanity/base/types/**/*.ts", "./**/*.ts", "./**/*.tsx"]
6 | }
```
## `web/.eslintrc.js`
```
1 | module.exports = {
2 |   rules: {},
3 | };
```
## `web/README.md`
```
 1 | # Sisizathu Hub Solutions (Pvt) Ltd
 2 | 
 3 | A complete full-stack web-app created with `JAMstack`. ([Gatsby.js](https://www.gatsbyjs.org/) & [Sanity.io](https://sanity.io)).
 4 | Built to showcase Sisizathu Hub's R&D capabilities, AI publications, and digital transformation services.
 5 | 
 6 | ## Project Details
 7 | `Gatsby.js` was used for the frontend and `Sanity.io` for the headless CMS, with `graphql` used to source content.
 8 | 
 9 | - [React.js](https://reactjs.org/)
10 | - [Gatsby.js](https://www.gatsbyjs.org/)
11 | - [Sanity.io](https://sanity.io/)
12 | 
13 | ## License
14 | [MIT][mit]
```
## `web/gatsby-browser.js`
```
 1 | // fonts
 2 | import '@fontsource/poppins/500.css';
 3 | import '@fontsource/poppins/700.css';
 4 | import '@fontsource/poppins/600.css';
 5 | import '@fontsource/inter/500.css';
 6 | 
 7 | import React from 'react';
 8 | import Layout from './src/components/Layout';
 9 | 
10 | export const wrapPageElement = ({ element, props }) => (
11 |   <Layout {...props}>{element}</Layout>
12 | );
```
## `web/gatsby-config.js`
```
  1 | require("dotenv").config("./.env");
  2 | const sanityConfig = require("./sanity-config.js");
  3 | 
  4 | module.exports = {
  5 |   siteMetadata: {
  6 |     title: `Sisizathu Hub`,
  7 |     siteUrl: `https://sisizathuhub.co.za`,
  8 |     description: `Sisizathu Hub - IT Solutions for SMMEs`,
  9 |   },
 10 |   plugins: [
 11 |     `gatsby-plugin-react-helmet`,
 12 |     `gatsby-plugin-image`,
 13 |     `gatsby-plugin-sharp`,
 14 |     `gatsby-transformer-sharp`,
 15 |     {
 16 |       resolve: "gatsby-source-sanity",
 17 |       options: {
 18 |         ...sanityConfig,
 19 |       },
 20 |     },
 21 |     {
 22 |       resolve: "gatsby-plugin-styled-components",
 23 |     },
 24 |     {
 25 |       resolve: `gatsby-plugin-local-search`,
 26 |       options: {
 27 |         name: `blogs`,
 28 |         engine: `flexsearch`,
 29 |         engineOptions: {
 30 |           tokenize: "forward",
 31 |         },
 32 |         query: `
 33 |         {
 34 |           allSanityBlog {
 35 |             nodes {
 36 |               id
 37 |               title
 38 |               publishedAt
 39 |               slug {
 40 |                 current
 41 |               }
 42 |               coverImage {
 43 |                 alt
 44 |                 asset {
 45 |                   gatsbyImageData
 46 |                 }
 47 |               }
 48 |             }
 49 |           }
 50 | 
 51 |         } 
 52 |         `,
 53 |         /* ref, index et. al. is to let the plugin know the result of the graphql query, and also specifieis for it what result we expect from the query */
 54 |         /* data is the result of the query */
 55 |         ref: "id",
 56 |         index: ["title"],
 57 |         store: ["id", "title", "publishedAt", "slug", "coverImage"],
 58 |         normalizer: ({ data }) =>
 59 |           data.allSanityBlog.nodes.map((node) => ({
 60 |             id: node.id,
 61 |             title: node.title,
 62 |             publishedAt: node.publishedAt,
 63 |             slug: node.slug,
 64 |             coverImage: node.coverImage,
 65 |           })),
 66 |       },
 67 |     },
 68 |     {
 69 |       resolve: `gatsby-plugin-local-search`,
 70 |       options: {
 71 |         name: `categories`,
 72 |         engine: `flexsearch`,
 73 |         engineOptions: {
 74 |           tokenize: "forward",
 75 |         },
 76 |         query: `
 77 |         {
 78 |           allSanityCategory {
 79 |             nodes{
 80 |               id
 81 |               title
 82 |               slug {
 83 |                 current
 84 |               }
 85 |             }
 86 |           }
 87 |         } 
 88 |         `,
 89 |         ref: "id",
 90 |         index: ["title"],
 91 |         store: ["id", "title", "slug"],
 92 |         normalizer: ({ data }) =>
 93 |           data.allSanityCategory.nodes.map((node) => ({
 94 |             id: node.id,
 95 |             title: node.title,
 96 |             slug: node.slug,
 97 |           })),
 98 |       },
 99 |     },
100 |     {
101 |       resolve: `gatsby-plugin-local-search`,
102 |       options: {
103 |         name: `activities`,
104 |         engine: `flexsearch`,
105 |         engineOptions: {
106 |           tokenize: "forward",
107 |         },
108 |         query: `
109 |         {
110 |           allSanityActivity {
111 |             nodes{
112 |               id
113 |               title
114 |               slug {
115 |                 current
116 |               }
117 |             }
118 |           }
119 |         } 
120 |         `,
121 |         ref: "id",
122 |         index: ["title"],
123 |         store: ["id", "title", "slug"],
124 |         normalizer: ({ data }) =>
125 |           data.allSanityActivity.nodes.map((node) => ({
126 |             id: node.id,
127 |             title: node.title,
128 |             slug: node.slug,
129 |           })),
130 |       },
131 |     },
132 |     {
133 |       resolve: `gatsby-plugin-local-search`,
134 |       options: {
135 |         name: `authors`,
136 |         engine: `flexsearch`,
137 |         engineOptions: {
138 |           tokenize: "forward",
139 |         },
140 |         query: `
141 |         {
142 |           allSanityAuthor {
143 |             nodes{
144 |               id
145 |               name
146 |               slug {
147 |                 current
148 |               }
149 |               profileImage {
150 |                 alt
151 |                 asset{
152 |                   gatsbyImageData
153 |                 }
154 |               }
155 |             }
156 |           }
157 |         } 
158 |         `,
159 |         ref: "id",
160 |         index: ["name"],
161 |         store: ["id", "name", "slug", "profileImage"],
162 |         normalizer: ({ data }) =>
163 |           data.allSanityAuthor.nodes.map((node) => ({
164 |             id: node.id,
165 |             name: node.name,
166 |             slug: node.slug,
167 |             profileImage: node.profileImage,
168 |           })),
169 |       },
170 |     },
171 |     {
172 |   resolve: `gatsby-plugin-local-search`,
173 |   options: {
174 |     name: `publications`,
175 |     engine: `flexsearch`,
176 |     engineOptions: { tokenize: "forward" },
177 |     query: `
178 |     {
179 |       allSanityPublication {
180 |         nodes {
181 |           id
182 |           title
183 |           slug { current }
184 |           coverImage { alt, asset { gatsbyImageData } }
185 |         }
186 |       }
187 |     } 
188 |     `,
189 |     ref: "id",
190 |     index: ["title"],
191 |     store: ["id", "title", "slug", "coverImage"],
192 |     normalizer: ({ data }) =>
193 |       data.allSanityPublication.nodes.map((node) => ({
194 |         id: node.id,
195 |         title: node.title,
196 |         slug: node.slug,
197 |         coverImage: node.coverImage,
198 |       })),
199 |   },
200 | },
201 |   ],
202 | };
```
## `web/gatsby-node.js`
```
  1 | /* creating pages programmatically instead of creating them in files isnde the Pages folder */
  2 | exports.createPages = async ({ graphql, actions }) => {
  3 |   const postsPerPage = parseInt(process.env.GATSBY_POST_PER_PAGE) || 3;
  4 |   // resolving templates paths
  5 |   const singlePublicationTemplate = require.resolve('./src/templates/single-publication.js');
  6 |   const publicationListTemplate = require.resolve('./src/templates/publication-list.js');
  7 |   const singleBlogTemplate = require.resolve('./src/templates/single-blog.js');
  8 |   const singleCategoryTemplate = require.resolve(
  9 |     './src/templates/single-category.js'
 10 |   );
 11 |   const singleActivityTemplate = require.resolve(
 12 |     './src/templates/single-activity.js'
 13 |   );
 14 |   const blogListTemplate = require.resolve('./src/templates/blog-list.js');
 15 |   const categoryListTemplate = require.resolve(
 16 |     './src/templates/category-list.js'
 17 |   );
 18 |   const activityListTemplate = require.resolve(
 19 |     './src/templates/activity-list.js'
 20 |   );
 21 |   const singleAuthorTemplate = require.resolve(
 22 |     './src/templates/single-author.js'
 23 |   );
 24 |   const authorListTemplate = require.resolve('./src/templates/author-list.js');
 25 | 
 26 |   const { createPage } = actions;
 27 | 
 28 |   const result = await graphql(`
 29 |     {
 30 |       allSanityBlog {
 31 |         nodes {
 32 |           id
 33 |           slug {
 34 |             current
 35 |           }
 36 |         }
 37 |       }
 38 |       allSanityCategory {
 39 |         nodes {
 40 |           id
 41 |           slug {
 42 |             current
 43 |           }
 44 |         }
 45 |       }
 46 |       allSanityAuthor {
 47 |         nodes {
 48 |           id
 49 |           slug {
 50 |             current
 51 |           }
 52 |         }
 53 |       }
 54 |       allSanityActivity {
 55 |         nodes {
 56 |           id
 57 |           slug {
 58 |             current
 59 |           }
 60 |         }
 61 |       }
 62 |       allSanityPublication { nodes { id, slug { current } } }
 63 |     }
 64 |   `);
 65 | 
 66 |   if (result.errors) throw result.errors;
 67 |   const blogs = result.data.allSanityBlog.nodes;
 68 |   const categories = result.data.allSanityCategory.nodes;
 69 |   const authors = result.data.allSanityAuthor.nodes;
 70 |   const activities = result.data.allSanityActivity.nodes;
 71 |   const publications = result.data.allSanityPublication.nodes;
 72 | 
 73 |   // creating single blog pages
 74 |   blogs.forEach((blog) => {
 75 |     createPage({
 76 |       path: `/spotlight/${blog.slug.current}`,
 77 |       component: singleBlogTemplate,
 78 |       context: { id: blog.id },
 79 |     });
 80 |   });
 81 | 
 82 |   // creating single category pages
 83 |   categories.forEach((category) => {
 84 |     createPage({
 85 |       path: `/categories/${category.slug.current}`,
 86 |       component: singleCategoryTemplate,
 87 |       context: { id: category.id },
 88 |     });
 89 |   });
 90 | 
 91 |   // single Author pages
 92 |   authors.forEach((author) => {
 93 |     createPage({
 94 |       path: `/team/${author.slug.current}`,
 95 |       component: singleAuthorTemplate,
 96 |       context: { id: author.id },
 97 |     });
 98 |   });
 99 | 
100 |   //  creating single activity pages
101 |   activities.forEach((activity) => {
102 |     createPage({
103 |       path: `/services/${activity.slug.current}`,
104 |       component: singleActivityTemplate,
105 |       context: { id: activity.id },
106 |     });
107 |   });
108 | 
109 |   // Creating single publication pages
110 |   publications.forEach((pub) => {
111 |     actions.createPage({
112 |       path: `/publications/${pub.slug.current}`,
113 |       component: singlePublicationTemplate,
114 |       context: { id: pub.id },
115 |     });
116 |   });
117 | 
118 |   // blogs paginated pages
119 |   const totalBlogListPages = Math.ceil(blogs.length / postsPerPage);
120 |   Array.from({ length: totalBlogListPages }).forEach((_, index) => {
121 |     createPage({
122 |       path: index === 0 ? `/spotlight` : `/spotlight/${index + 1}`,
123 |       component: blogListTemplate,
124 |       context: {
125 |         limit: postsPerPage,
126 |         offset: index * postsPerPage,
127 |         numberOfPages: totalBlogListPages,
128 |         currentPage: index + 1,
129 |       },
130 |     });
131 |   });
132 | 
133 |   // category paginated pages
134 |   const totalCategoryListPages = Math.ceil(categories.length / postsPerPage);
135 |   Array.from({ length: totalCategoryListPages }).forEach((_, index) => {
136 |     createPage({
137 |       path: index === 0 ? `/categories` : `/categories/${index + 1}`,
138 |       component: categoryListTemplate,
139 |       context: {
140 |         limit: postsPerPage,
141 |         offset: index * postsPerPage,
142 |         numberOfPages: totalCategoryListPages,
143 |         currentPage: index + 1,
144 |       },
145 |     });
146 |   });
147 | 
148 |   // Author paginated pages
149 |   const totalAuthorListPages = Math.ceil(authors.length / postsPerPage);
150 |   Array.from({ length: totalAuthorListPages }).forEach((_, index) => {
151 |     createPage({
152 |       path: index === 0 ? `/team` : `/team/${index + 1}`,
153 |       component: authorListTemplate,
154 |       context: {
155 |         limit: postsPerPage,
156 |         offset: index * postsPerPage,
157 |         numberOfPages: totalAuthorListPages,
158 |         currentPage: index + 1,
159 |       },
160 |     });
161 |   });
162 | 
163 |   // activity paginated pages
164 |   const totalActivityListPages = Math.ceil(activities.length / 7);
165 |   Array.from({ length: totalActivityListPages }).forEach((_, index) => {
166 |     createPage({
167 |       path: index === 0 ? `/services` : `/services/${index + 1}`,
168 |       component: activityListTemplate,
169 |       context: {
170 |         limit: 7,
171 |         offset: index * 7,
172 |         numberOfPages: totalActivityListPages,
173 |         currentPage: index + 1,
174 |       },
175 |     });
176 |   });
177 | 
178 |   // publication paginated pages
179 |   const totalPubPages = Math.ceil(publications.length / postsPerPage) || 1;
180 |   Array.from({ length: totalPubPages }).forEach((_, i) => {
181 |     actions.createPage({
182 |       path: i === 0 ? `/publications` : `/publications/${i + 1}`,
183 |       component: publicationListTemplate,
184 |       context: { limit: postsPerPage, offset: i * postsPerPage, numberOfPages: totalPubPages, currentPage: i + 1 },
185 |     });
186 |   });
187 | };
```
## `web/gatsby-ssr.js`
```
1 | import React from 'react';
2 | import Layout from './src/components/Layout';
3 | 
4 | export const wrapPageElement = ({ element, props }) => (
5 |   <Layout {...props}>{element}</Layout>
6 | );
```
## `web/package.json`
```
 1 | {
 2 |   "name": "react-js-fullstack-web-app",
 3 |   "version": "1.0.0",
 4 |   "private": true,
 5 |   "description": "saint-christian-templ",
 6 |   "author": "Christian Simbarashe",
 7 |   "keywords": [
 8 |     "gatsby"
 9 |   ],
10 |   "scripts": {
11 |     "dev": "gatsby develop",
12 |     "start": "gatsby develop",
13 |     "build": "gatsby build",
14 |     "serve": "gatsby serve",
15 |     "clean": "gatsby clean"
16 |   },
17 |   "dependencies": {
18 |     "@fontsource/inter": "^4.5.2",
19 |     "@fontsource/poppins": "^4.5.1",
20 |     "@portabletext/react": "^1.0.2",
21 |     "@sanity/asset-utils": "^1.2.3",
22 |     "axios": "^0.26.0",
23 |     "babel-plugin-styled-components": "^2.0.2",
24 |     "clsx": "^1.1.1",
25 |     "date-fns": "^2.28.0",
26 |     "gatsby": "^4.6.0",
27 |     "gatsby-plugin-image": "^2.6.0",
28 |     "gatsby-plugin-local-search": "^2.0.1",
29 |     "gatsby-plugin-react-helmet": "^5.7.0",
30 |     "gatsby-plugin-sharp": "^4.6.0",
31 |     "gatsby-plugin-styled-components": "^5.6.0",
32 |     "gatsby-source-filesystem": "^4.6.0",
33 |     "gatsby-source-sanity": "^7.3.2",
34 |     "gatsby-transformer-sharp": "^4.6.0",
35 |     "normalize.css": "^8.0.1",
36 |     "react": "^17.0.1",
37 |     "react-dom": "^17.0.1",
38 |     "react-helmet": "^6.1.0",
39 |     "react-icons": "^4.3.1",
40 |     "react-syntax-highlighter": "^15.4.5",
41 |     "react-use-flexsearch": "^0.1.1",
42 |     "styled-components": "^5.3.3"
43 |   },
44 |   "devDependencies": {
45 |     "dotenv": "^16.0.0"
46 |   },
47 |   "overrides": {
48 |     "msgpackr": "^1.10.2",
49 |     "lmdb": "^2.8.5"
50 |   }
51 | }
```
## `web/sanity-config.js`
```
1 | module.exports = {
2 |   projectId: process.env.GATSBY_SANITY_PROJECT_ID,
3 |   dataset: process.env.GATSBY_SANITY_DATASET,
4 | };
```
## `web/src/components/ConstrainedPortableText.js`
```
  1 | import { PortableText } from '@portabletext/react';
  2 | import React from 'react';
  3 | import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
  4 | import theme from 'react-syntax-highlighter/dist/esm/styles/prism/vs-dark';
  5 | import { getImage, getImageDimensions } from '@sanity/asset-utils';
  6 | import { GatsbyImage } from 'gatsby-plugin-image';
  7 | import ParagraphText from './typography/ParagraphText';
  8 | import { Title } from './typography/Title';
  9 | import sanityConfig from '../../sanity-config';
 10 | import { getSanityImageData } from '../utils/getSanityImageData';
 11 | import { CustomImageStyles } from '../styles/CustomImageStyles';
 12 | 
 13 | const constrainedPortableTextComponents = {
 14 |   block: {
 15 |     normal: ({ children }) => {
 16 |       // Check if children is not null and is an object
 17 |       if (!children || typeof children !== 'object') {
 18 |         // Handle the case where children is not an object or is null, for example, render an empty block
 19 |         return null;
 20 |       }
 21 | 
 22 |       // Extract text content from JSON structure
 23 |       const extractTextContent = (data) => {
 24 |         if (Array.isArray(data)) {
 25 |           return data.map((item) => extractTextContent(item)).join(' ');
 26 |         }
 27 |         if (typeof data === 'object' && data !== null) {
 28 |           // Filter out keys that correspond to node names
 29 |           const filteredValues = Object.values(data).filter(
 30 |             (value) =>
 31 |               typeof value === 'object' && value !== null && '_type' in value
 32 |           );
 33 |           return filteredValues
 34 |             .map((value) => extractTextContent(value))
 35 |             .join(' ');
 36 |         }
 37 |         if (typeof data === 'string') {
 38 |           return data;
 39 |         }
 40 |         return '';
 41 |       };
 42 | 
 43 |       // Extract text content from children
 44 |       const fullText = extractTextContent(children);
 45 | 
 46 |       // Check if the number of characters exceeds the limit
 47 |       if (fullText.length > 250) {
 48 |         // Slice the text to get the first 250 characters and add an ellipsis
 49 |         const truncatedText = `${fullText.slice(0, 250)} ...`;
 50 | 
 51 |         // Render the truncated text
 52 |         return <ParagraphText>{truncatedText}</ParagraphText>;
 53 |       }
 54 | 
 55 |       // If the number of characters is within the limit, render the full text
 56 |       return <ParagraphText>{fullText}</ParagraphText>;
 57 |     },
 58 |     h1: ({ children }) => <Title>{children}</Title>,
 59 |   },
 60 |   marks: {
 61 |     code: ({ children }) => (
 62 |       <SyntaxHighlighter style={theme} className="bodyCode">
 63 |         {String(children).replace(/\n$/, '')}
 64 |       </SyntaxHighlighter>
 65 |     ),
 66 |   },
 67 |   types: {
 68 |     customCode: ({ value }) => (
 69 |       <SyntaxHighlighter
 70 |         style={theme}
 71 |         language={value.code.language}
 72 |         className="bodyCode"
 73 |       >
 74 |         {String(value.code.code).replace(/\n$/, '')}
 75 |       </SyntaxHighlighter>
 76 |     ),
 77 |     customImage: ({ value }) => {
 78 |       const imageData = getImage(value.asset, sanityConfig).asset;
 79 |       const { width, height } = getImageDimensions(value);
 80 | 
 81 |       const image = {
 82 |         url: imageData.url,
 83 |         width,
 84 |         height,
 85 |       };
 86 | 
 87 |       const gatsbyImageData = getSanityImageData({
 88 |         image,
 89 |         layout: 'constrained',
 90 |       });
 91 | 
 92 |       return (
 93 |         <CustomImageStyles>
 94 |           <GatsbyImage
 95 |             image={gatsbyImageData}
 96 |             alt={value.alt}
 97 |             className="bodyImage custom-image"
 98 |           />
 99 |         </CustomImageStyles>
100 |       );
101 |     },
102 |   },
103 | };
104 | 
105 | function ConstrainedPortableText({ value }) {
106 |   return (
107 |     <PortableText
108 |       value={value}
109 |       components={constrainedPortableTextComponents}
110 |     />
111 |   );
112 | }
113 | 
114 | export default ConstrainedPortableText;
```
## `web/src/components/Footer.js`
```
 1 | import { Link } from 'gatsby';
 2 | import React from 'react';
 3 | import { menu } from '../constants/menu';
 4 | import { socialLinks } from '../constants/socialLinks';
 5 | import { FooterStyles } from '../styles/FooterStyles';
 6 | import Logo from './Logo';
 7 | import ParagraphText from './typography/ParagraphText';
 8 | 
 9 | function Footer() {
10 |   return (
11 |     <FooterStyles>
12 |       <div className="container">
13 |         <Logo />
14 |         <ParagraphText className="footer__text">
15 |           "Sisizathu Hub is a technology powerhouse dedicated to bridging the
16 |           digital gap for SMMEs. By providing managed cybersecurity, bespoke
17 |           software solutions, and robust hosting infrastructure, we ensure your
18 |           business is secure, scalable, and ready for the future"
19 |         </ParagraphText>
20 |         <ul className="footer__menuList">
21 |           {menu.map((item) => (
22 |             <li key={item.path}>
23 |               <Link to={item.path}>{item.title}</Link>
24 |             </li>
25 |           ))}
26 |         </ul>
27 |         <ul className="footer__socialList">
28 |           {socialLinks.map((item) => (
29 |             <li key={item.name}>
30 |               <a href={item.url} target="_blank" rel="noreferrer">
31 |                 {item.icon}
32 |               </a>
33 |             </li>
34 |           ))}
35 |         </ul>
36 |         <ParagraphText className="copyright">
37 |           39 Rivier Street, Bothaville, 9660, Free State, South Africa
38 |         </ParagraphText>
39 |         <ParagraphText className="copyright">
40 |           © Sisizathu Hub (Pvt) Ltd | EST. 2014 |{" "}
41 |           {new Date().getFullYear()} | All rights reserved
42 |         </ParagraphText>
43 |       </div>
44 |     </FooterStyles>
45 |   );
46 | }
47 | 
48 | export default Footer;
```
## `web/src/components/Header.js`
```
  1 | import React, { useContext, useEffect, useState } from 'react';
  2 | import { Link, graphql, useStaticQuery } from 'gatsby';
  3 | import axios from 'axios';
  4 | import clsx from 'clsx';
  5 | import { MdClose, MdMenu, MdSearch } from 'react-icons/md';
  6 | import HeaderStyles from '../styles/HeaderStyles';
  7 | import Logo from './Logo';
  8 | import ActionButton from './buttons/ActionButton';
  9 | import { menu } from '../constants/menu';
 10 | import { SearchModalContext } from '../contexts/searchModalContext';
 11 | 
 12 | // NEW: Moved the GraphQL query from SearchModal to Header
 13 | const searchUrisQuery = graphql`
 14 |   {
 15 |     localSearchBlogs { publicStoreURL publicIndexURL }
 16 |     localSearchCategories { publicStoreURL publicIndexURL }
 17 |     localSearchAuthors { publicStoreURL publicIndexURL }
 18 |     localSearchActivities { publicStoreURL publicIndexURL }
 19 |   }
 20 | `;
 21 | 
 22 | function Header() {
 23 |   const [isNavOpen, setIsNavOpen] = useState(false);
 24 |   const { openSearchModal, searchIndexStore, setSearchIndexStore } = useContext(SearchModalContext);
 25 |   const data = useStaticQuery(searchUrisQuery); // Fetch endpoints
 26 | 
 27 |   useEffect(() => {
 28 |     // FIX: Body overflow bug handled correctly with cleanup function
 29 |     document.body.style.overflow = isNavOpen ? 'hidden' : 'unset';
 30 |     return () => {
 31 |       document.body.style.overflow = 'unset';
 32 |     };
 33 |   }, [isNavOpen]);
 34 | 
 35 |   // NEW: Prefetch Logic
 36 |   const prefetchSearchData = async () => {
 37 |     // Prevent duplicate fetching if already loaded or loading
 38 |     if (searchIndexStore) return;
 39 | 
 40 |     // Set temporary loading state
 41 |     setSearchIndexStore({ isLoading: true });
 42 | 
 43 |     try {
 44 |       const [
 45 |         { data: blogsIndex }, { data: blogsStore },
 46 |         { data: categoriesIndex }, { data: categoriesStore },
 47 |         { data: authorsIndex }, { data: authorsStore },
 48 |         { data: activitiesIndex }, { data: activitiesStore },
 49 |       ] = await Promise.all([
 50 |         axios.get(data.localSearchBlogs.publicIndexURL),
 51 |         axios.get(data.localSearchBlogs.publicStoreURL),
 52 |         axios.get(data.localSearchCategories.publicIndexURL),
 53 |         axios.get(data.localSearchCategories.publicStoreURL),
 54 |         axios.get(data.localSearchAuthors.publicIndexURL),
 55 |         axios.get(data.localSearchAuthors.publicStoreURL),
 56 |         axios.get(data.localSearchActivities.publicIndexURL),
 57 |         axios.get(data.localSearchActivities.publicStoreURL),
 58 |       ]);
 59 | 
 60 |       // Save to context
 61 |       setSearchIndexStore({
 62 |         blogs: { index: blogsIndex, store: blogsStore },
 63 |         categories: { index: categoriesIndex, store: categoriesStore },
 64 |         authors: { index: authorsIndex, store: authorsStore },
 65 |         activities: { index: activitiesIndex, store: activitiesStore },
 66 |       });
 67 |     } catch (error) {
 68 |       console.error("Failed to prefetch search indexes:", error);
 69 |       setSearchIndexStore(null); // Reset on failure so it can try again
 70 |     }
 71 |   };
 72 | 
 73 |   const handleSearchModalOpen = () => {
 74 |     prefetchSearchData(); // Failsafe: Fetch if they clicked without hovering (e.g. mobile tap)
 75 |     openSearchModal();
 76 |   };
 77 | 
 78 |   const handleNavItemClick = () => {
 79 |     if (isNavOpen) setIsNavOpen(false);
 80 |   };
 81 | 
 82 |   // FIX: Helper for keyboard accessibility
 83 |   const handleKeydown = (e, action) => {
 84 |     if (e.key === 'Enter' || e.key === ' ') {
 85 |       e.preventDefault();
 86 |       action();
 87 |     }
 88 |   };
 89 | 
 90 |   return (
 91 |     <HeaderStyles>
 92 |       <div className="container">
 93 |         <div className="header__container">
 94 |           <div className="logo">
 95 |             <Logo />
 96 |           </div>
 97 |           <div className={clsx('nav__wrapper', isNavOpen && 'open')}>
 98 |             
 99 |             {/* MOBILE ICONS */}
100 |             <div className="mobileIcon">
101 |               <div className="searchIcon">
102 |                 <div
103 |                   className="searchIcon__wrapper"
104 |                   onClick={handleSearchModalOpen}
105 |                   onMouseEnter={prefetchSearchData} // PREFETCH TRIGGER
106 |                   onKeyDown={(e) => handleKeydown(e, handleSearchModalOpen)}
107 |                   tabIndex={0}
108 |                   role="button"
109 |                   aria-label="Open Search"
110 |                 >
111 |                   <MdSearch />
112 |                 </div>
113 |               </div>
114 |               <ActionButton
115 |                 className="mobileMenuBtn"
116 |                 onClick={() => setIsNavOpen(true)}
117 |                 onKeyDown={(e) => handleKeydown(e, () => setIsNavOpen(true))}
118 |                 aria-label="Open Menu"
119 |               >
120 |                 <MdMenu />
121 |               </ActionButton>
122 |             </div>
123 | 
124 |             {/* MOBILE BACKDROP */}
125 |             {isNavOpen && (
126 |               <div
127 |                 aria-label="Close Menu"
128 |                 role="button"
129 |                 tabIndex={0}
130 |                 className="mobileNavBg"
131 |                 onClick={() => setIsNavOpen(false)}
132 |                 onKeyDown={(e) => handleKeydown(e, () => setIsNavOpen(false))}
133 |               />
134 |             )}
135 | 
136 |             <nav>
137 |               <ActionButton
138 |                 className="mobileMenuCloseBtn"
139 |                 onClick={() => setIsNavOpen(false)}
140 |                 onKeyDown={(e) => handleKeydown(e, () => setIsNavOpen(false))}
141 |                 aria-label="Close Menu"
142 |               >
143 |                 <MdClose />
144 |               </ActionButton>
145 |               <ul>
146 |                 {menu.map((item) => (
147 |                   <li key={item.path}>
148 |                     <Link to={item.path} onClick={handleNavItemClick}>
149 |                       {item.title}
150 |                     </Link>
151 |                   </li>
152 |                 ))}
153 |                 
154 |                 {/* DESKTOP SEARCH ICON */}
155 |                 <li className="searchIcon">
156 |                   <div
157 |                     className="searchIcon__wrapper"
158 |                     onClick={handleSearchModalOpen}
159 |                     onMouseEnter={prefetchSearchData} // PREFETCH TRIGGER
160 |                     onKeyDown={(e) => handleKeydown(e, handleSearchModalOpen)}
161 |                     tabIndex={0}
162 |                     role="button"
163 |                     aria-label="Open Search"
164 |                   >
165 |                     <MdSearch />
166 |                   </div>
167 |                 </li>
168 |               </ul>
169 |             </nav>
170 |           </div>
171 |         </div>
172 |       </div>
173 |     </HeaderStyles>
174 |   );
175 | }
176 | 
177 | export default Header;
```
## `web/src/components/Layout.js`
```
 1 | import React from 'react';
 2 | import Header from './Header';
 3 | import GlobalStyles from '../styles/GlobalStyles';
 4 | import 'normalize.css/normalize.css';
 5 | import Footer from './Footer';
 6 | import Search from './search/SearchModal';
 7 | import { SearchModalContextProvider } from '../contexts/searchModalContext';
 8 | 
 9 | function Layout({ children }) {
10 |   return (
11 |     <SearchModalContextProvider>
12 |       <GlobalStyles />
13 |       <Search /> {/* adding it to the component tree for it to work */}
14 |       <Header />
15 |       <main>{children}</main>
16 |       <Footer />
17 |     </SearchModalContextProvider>
18 |   );
19 | }
20 | 
21 | export default Layout;
```
## `web/src/components/Logo.js`
```
 1 | import React from 'react';
 2 | import { StaticImage } from 'gatsby-plugin-image';
 3 | import LogoStyles from '../styles/LogoStyles';
 4 | 
 5 | function Logo() {
 6 |   return (
 7 |     <LogoStyles to="/">
 8 |       <StaticImage 
 9 |         src="../images/sisizathuhub.jpg" 
10 |         height={50} /* Only restrict the height, let Gatsby calculate the natural width! */
11 |         alt="Sisizathu Hub Logo"
12 |         objectFit="contain"
13 |       />
14 |     </LogoStyles>
15 |   );
16 | }
17 | 
18 | export default Logo;
```
## `web/src/components/MyPortableText.js`
```
 1 | import { PortableText } from '@portabletext/react';
 2 | import React from 'react';
 3 | import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
 4 | import theme from 'react-syntax-highlighter/dist/esm/styles/prism/vs-dark';
 5 | import { getImage, getImageDimensions } from '@sanity/asset-utils';
 6 | import { GatsbyImage } from 'gatsby-plugin-image';
 7 | import ParagraphText from './typography/ParagraphText';
 8 | import { Title } from './typography/Title';
 9 | import sanityConfig from '../../sanity-config';
10 | import { getSanityImageData } from '../utils/getSanityImageData';
11 | import { CustomImageStyles } from '../styles/CustomImageStyles';
12 | 
13 | const myPortableTextComponents = {
14 |   block: {
15 |     normal: ({ children }) => <ParagraphText>{children}</ParagraphText>,
16 |     h1: ({ children }) => <Title>{children}</Title>,
17 |   },
18 |   marks: {
19 |     code: ({ children }) => (
20 |       <SyntaxHighlighter style={theme} className="bodyCode">
21 |         {String(children).replace(/\n$/, '')}
22 |       </SyntaxHighlighter>
23 |     ),
24 |   },
25 |   types: {
26 |     customImage: ({ value }) => {
27 |       const imageData = getImage(value.asset, sanityConfig).asset;
28 |       const { width, height } = getImageDimensions(value);
29 | 
30 |       const image = {
31 |         url: imageData.url,
32 |         width,
33 |         height,
34 |       };
35 | 
36 |       const gatsbyImageData = getSanityImageData({
37 |         image,
38 |         layout: 'constrained',
39 |       });
40 | 
41 |       return (
42 |         <CustomImageStyles>
43 |           <GatsbyImage
44 |             image={gatsbyImageData}
45 |             alt={value.alt}
46 |             className="bodyImage custom-image"
47 |           />
48 |         </CustomImageStyles>
49 |       );
50 |     },
51 |   },
52 | };
53 | 
54 | function MyPortableText({ value }) {
55 |   return <PortableText value={value} components={myPortableTextComponents} />;
56 | }
57 | 
58 | export default MyPortableText;
```
## `web/src/components/PageHeader.js`
```
 1 | import React from 'react';
 2 | import { PageHeaderStyles } from '../styles/PageHeaderStyles';
 3 | import ParagraphText from './typography/ParagraphText';
 4 | import { SectionTitle } from './typography/Title';
 5 | 
 6 | function PageHeader({ title, description, children, className }) {
 7 |   return (
 8 |     <div className={className}>
 9 |       <PageHeaderStyles>
10 |         <SectionTitle>{title}</SectionTitle>
11 |         <ParagraphText>{description}</ParagraphText>
12 |         {children}
13 |       </PageHeaderStyles>
14 |     </div>
15 |   );
16 | }
17 | 
18 | export default PageHeader;
```
## `web/src/components/PageSpace.js`
```
 1 | import React from 'react';
 2 | import { PageSpaceStyles } from '../styles/PageSpaceStyles';
 3 | 
 4 | function PageSpace({ top, bottom, children }) {
 5 |   return (
 6 |     <PageSpaceStyles top={top} bottom={bottom}>
 7 |       {children}
 8 |     </PageSpaceStyles>
 9 |   );
10 | }
11 | 
12 | export default PageSpace;
```
## `web/src/components/Pagination.js`
```
 1 | import React from 'react';
 2 | import { Link } from 'gatsby';
 3 | import clsx from 'clsx';
 4 | import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
 5 | import { PaginationStyles } from '../styles/PaginationStyles';
 6 | import ParagraphText from './typography/ParagraphText';
 7 | 
 8 | function Pagination({ baseURL, numberOfPages, currentPage }) {
 9 |   const prevPage = currentPage - 1 <= 1 ? '' : (currentPage - 1).toString();
10 |   const nextPage = (currentPage + 1).toString();
11 |   return (
12 |     <div className="container">
13 |       <PaginationStyles>
14 |         <div className="icons">
15 |           <Link
16 |             to={`${baseURL}/${prevPage}`}
17 |             className={clsx(currentPage <= 1 && 'disabled')}
18 |           >
19 |             <FiChevronLeft /> Prev
20 |           </Link>
21 |           <Link
22 |             to={`${baseURL}/${nextPage}`}
23 |             className={clsx(currentPage >= numberOfPages && 'disabled')}
24 |           >
25 |             Next <FiChevronRight />
26 |           </Link>
27 |         </div>
28 |         <ParagraphText>
29 |           page {currentPage} of {numberOfPages} pages
30 |         </ParagraphText>
31 |       </PaginationStyles>
32 |     </div>
33 |   );
34 | }
35 | 
36 | export default Pagination;
```
## `web/src/components/SectionDivider.js`
```
 1 | import React from 'react';
 2 | import styled, { keyframes } from 'styled-components';
 3 | 
 4 | const pulseGlow = keyframes`
 5 |   0% { opacity: 0.5; }
 6 |   100% { opacity: 1; }
 7 | `;
 8 | 
 9 | const DividerWrapper = styled.div`
10 |   position: relative;
11 |   width: 80%;
12 |   max-width: 800px;
13 |   height: 2px;
14 |   margin: 5rem auto;
15 |   background: linear-gradient(90deg, transparent, var(--primary), var(--secondary), transparent);
16 |   border-radius: 50%;
17 | 
18 |   &::after {
19 |     content: '';
20 |     position: absolute;
21 |     inset: 0;
22 |     border-radius: inherit;
23 |     box-shadow: 0 0 15px rgba(0, 174, 239, 0.5), 0 0 25px rgba(0, 174, 239, 0.3);
24 |     animation: ${pulseGlow} 2s infinite alternate;
25 |   }
26 | `;
27 | 
28 | export default function SectionDivider() {
29 |   return <DividerWrapper />;
30 | }
```
## `web/src/components/TechSphere.js`
```
  1 | import React, { useEffect, useState, useRef } from 'react';
  2 | import styled from 'styled-components';
  3 | 
  4 | const SphereContainer = styled.div`
  5 |   width: 100%;
  6 |   max-width: 500px;
  7 |   aspect-ratio: 1 / 1;
  8 |   margin: 0 auto;
  9 |   position: relative;
 10 |   display: flex;
 11 |   align-items: center;
 12 |   justify-content: center;
 13 |   
 14 |   /* Subtle ambient glow behind the sphere */
 15 |   &::before {
 16 |     content: '';
 17 |     position: absolute;
 18 |     width: 60%;
 19 |     height: 60%;
 20 |     background: radial-gradient(circle, rgba(0, 229, 255, 0.1) 0%, transparent 70%);
 21 |     filter: blur(40px);
 22 |     z-index: 0;
 23 |   }
 24 | `;
 25 | 
 26 | const IconWrapper = styled.div`
 27 |   position: absolute;
 28 |   display: flex;
 29 |   align-items: center;
 30 |   justify-content: center;
 31 |   will-change: transform, opacity, z-index; /* Hardware acceleration */
 32 |   
 33 |   img {
 34 |     width: clamp(24px, 5vw, 36px);
 35 |     height: clamp(24px, 5vw, 36px);
 36 |     opacity: 0.9;
 37 |   }
 38 | `;
 39 | 
 40 | // Math logic for sphere distribution
 41 | const generatePoints = (count) => {
 42 |   const points = [];
 43 |   const goldenAngle = Math.PI * (3 - Math.sqrt(5));
 44 |   for (let i = 0; i < count; i++) {
 45 |     const yRatio = 1 - (i / Math.max(1, count - 1)) * 2;
 46 |     const radiusAtY = Math.sqrt(1 - yRatio * yRatio);
 47 |     const theta = goldenAngle * i;
 48 |     const x = radiusAtY * Math.cos(theta);
 49 |     const z = radiusAtY * Math.sin(theta);
 50 |     points.push({ x, y: yRatio, z });
 51 |   }
 52 |   return points;
 53 | };
 54 | 
 55 | export default function TechSphere() {
 56 |   const [iconPaths, setIconPaths] = useState([]);
 57 |   const requestRef = useRef();
 58 |   const iconRefs = useRef([]); // Array to hold references to the DOM nodes
 59 |   const rotationRef = useRef(0); // Store rotation without triggering re-renders
 60 |   const points = useRef([]);
 61 | 
 62 |   useEffect(() => {
 63 |     try {
 64 |       const context = require.context('../images/svgs', false, /\.svg$/);
 65 |       const paths = context.keys().map(context);
 66 |       
 67 |       // Shuffle the array and pick 20 random icons for performance and visual clarity
 68 |       const shuffled = paths.sort(() => 0.5 - Math.random()).slice(0, 20);
 69 |       setIconPaths(shuffled);
 70 |       points.current = generatePoints(shuffled.length);
 71 |     } catch (err) {
 72 |       console.error("Could not find SVGs in folder.", err);
 73 |     }
 74 |   }, []);
 75 | 
 76 |   const animate = (time) => {
 77 |     // Update rotation directly in the ref (DOES NOT trigger a React re-render)
 78 |     rotationRef.current = time * 0.0002;
 79 |     
 80 |     const radius = window.innerWidth > 768 ? 220 : 150;
 81 | 
 82 |     points.current.forEach((point, i) => {
 83 |       const rotatedX = point.x * Math.cos(rotationRef.current) - point.z * Math.sin(rotationRef.current);
 84 |       const rotatedZ = point.x * Math.sin(rotationRef.current) + point.z * Math.cos(rotationRef.current);
 85 | 
 86 |       const perspective = 350 / (350 + rotatedZ * radius);
 87 |       const screenX = rotatedX * radius * perspective;
 88 |       const screenY = point.y * radius * perspective;
 89 | 
 90 |       const scale = Math.max(0.1, perspective);
 91 |       const opacity = perspective > 1 ? 1 : 0.1 + perspective * 0.6;
 92 |       const zIndex = Math.floor(perspective * 100);
 93 | 
 94 |       // Directly manipulate the DOM node for buttery smooth 60fps
 95 |       if (iconRefs.current[i]) {
 96 |         iconRefs.current[i].style.transform = `translate3d(${screenX}px, ${screenY}px, 0) scale(${scale})`;
 97 |         iconRefs.current[i].style.opacity = opacity;
 98 |         iconRefs.current[i].style.zIndex = zIndex;
 99 |       }
100 |     });
101 | 
102 |     requestRef.current = requestAnimationFrame(animate);
103 |   };
104 | 
105 |   useEffect(() => {
106 |     if (iconPaths.length > 0) {
107 |       requestRef.current = requestAnimationFrame(animate);
108 |     }
109 |     return () => cancelAnimationFrame(requestRef.current);
110 |   }, [iconPaths]);
111 | 
112 |   if (iconPaths.length === 0) return null;
113 | 
114 |   return (
115 |     <SphereContainer>
116 |       {iconPaths.map((path, i) => (
117 |         <IconWrapper
118 |           key={i}
119 |           ref={(el) => (iconRefs.current[i] = el)} // Attach ref to each icon
120 |         >
121 |           <img src={path.default || path} alt={`tech-icon-${i}`} />
122 |         </IconWrapper>
123 |       ))}
124 |     </SphereContainer>
125 |   );
126 | }
```
## `web/src/components/author/AuthorGrid.js`
```
 1 | import React from 'react';
 2 | import { AuthorGridStyles } from '../../styles/author/AuthorGridStyles';
 3 | import AuthorItem from './AuthorItem';
 4 | 
 5 | function AuthorGrid({ authors }) {
 6 |   return (
 7 |     <AuthorGridStyles>
 8 |       {authors.map((item) => (
 9 |         <AuthorItem
10 |           key={item.id}
11 |           name={item.name}
12 |           slug={item.slug}
13 |           profileImage={item.profileImage}
14 |         />
15 |       ))}
16 |     </AuthorGridStyles>
17 |   );
18 | }
19 | 
20 | export default AuthorGrid;
```
## `web/src/components/author/AuthorItem.js`
```
 1 | import React from "react";
 2 | import { GatsbyImage } from "gatsby-plugin-image";
 3 | import { AuthorItemStyles } from "../../styles/author/AuthorItemStyles";
 4 | import { Title } from "../typography/Title";
 5 | 
 6 | function AuthorItem({ name, slug, profileImage }) {
 7 |   return (
 8 |     <AuthorItemStyles className="author-item" to={`/team/${slug.current}`}>
 9 |       {profileImage && (
10 |         <GatsbyImage
11 |           image={profileImage.asset.gatsbyImageData}
12 |           alt={profileImage.alt || name}
13 |           className="profileImage"
14 |         />
15 |       )}
16 |       <Title>{name}</Title>
17 |     </AuthorItemStyles>
18 |   );
19 | }
20 | 
21 | export default AuthorItem;
```
## `web/src/components/blog/BlogGrid.js`
```
 1 | import React from 'react';
 2 | import { BlogGridStyles } from '../../styles/blog/BlogGridStyles';
 3 | import BlogItem from './BlogItem';
 4 | 
 5 | function BlogGrid({ blogs, prefix = "spotlight" }) {
 6 |   return (
 7 |     <BlogGridStyles>
 8 |       {blogs &&
 9 |         blogs.map((blog) => (
10 |           <BlogItem
11 |             key={blog.id}
12 |             path={blog.slug.current}
13 |             title={blog.title}
14 |             categories={blog.categories}
15 |             image={{
16 |               imageData: blog.coverImage?.asset?.gatsbyImageData,
17 |               altText: blog.coverImage?.alt,
18 |             }}
19 |             publishedAt={blog.publishedAt}
20 |             // Use the item's own prefix if it has one, otherwise fallback to the grid default
21 |             prefix={blog.prefix || prefix} 
22 |           />
23 |         ))}
24 |     </BlogGridStyles>
25 |   );
26 | }
27 | 
28 | export default BlogGrid;
```
## `web/src/components/blog/BlogItem.js`
```
 1 | import { Link } from 'gatsby';
 2 | import { GatsbyImage } from 'gatsby-plugin-image';
 3 | import { format } from 'date-fns';
 4 | import React from 'react';
 5 | import { BlogItemStyles } from '../../styles/blog/BlogItemStyles';
 6 | import ParagraphText from '../typography/ParagraphText';
 7 | import { Title } from '../typography/Title';
 8 | 
 9 | function BlogItem({ path, title, image, categories = [], publishedAt, prefix }) {
10 |   return (
11 |     <BlogItemStyles>
12 |       <Link to={`/${prefix}/${path}`}>
13 |         {image?.imageData && (
14 |           <GatsbyImage
15 |             image={image.imageData}
16 |             alt={image.altText || title}
17 |             className="img"
18 |           />
19 |         )}
20 |       </Link>
21 |       <Link to={`/${prefix}/${path}`}>
22 |         <Title className="title">{title}</Title>
23 |       </Link>
24 |       {publishedAt && (
25 |         <ParagraphText className="publishedAt">
26 |           {format(new Date(publishedAt), 'p, MMMM dd, yyyy')}
27 |         </ParagraphText>
28 |       )}
29 |       {categories.length > 0 && (
30 |         <ParagraphText className="categoriesText">
31 |           {categories.map((item, index) => (
32 |             <span key={item.slug.current}>
33 |               <Link to={`/categories/${item.slug.current}`}>{item.title}</Link>
34 |               {index < categories.length - 1 ? ', ' : ''}
35 |             </span>
36 |           ))}
37 |         </ParagraphText>
38 |       )}
39 |     </BlogItemStyles>
40 |   );
41 | }
42 | 
43 | export default BlogItem;
```
## `web/src/components/buttons/ActionButton.js`
```
 1 | import React from 'react';
 2 | import ActionButtonStyles from '../../styles/buttons/ActionButtonStyles';
 3 | 
 4 | // remove rest here to see its effect and also why we need it, and the effect of 2 func params in react
 5 | function ActionButton({ children, ...rest }) {
 6 |   return (
 7 |     <ActionButtonStyles
 8 |       className="mobileMenuBtn"
 9 |       role="button"
10 |       tabIndex={0}
11 |       {...rest}
12 |     >
13 |       {children}
14 |     </ActionButtonStyles>
15 |   );
16 | }
17 | 
18 | export default ActionButton;
```
## `web/src/components/buttons/Button.js`
```
 1 | import React from 'react';
 2 | import { buttonTypes } from '../../constants/buttonTypes';
 3 | import { ButtonStyles } from '../../styles/buttons/ButtonStyles';
 4 | 
 5 | function Button({ children, tag, variant = buttonTypes.primary, ...props }) {
 6 |   return (
 7 |     // tag allows us to render the component as either a tag we will specify. More explanation is needed // possibly because ButtonStyles is a styled components Link underneath??
 8 |     <ButtonStyles as={tag} {...props} variant={variant}>
 9 |       {children}
10 |     </ButtonStyles>
11 |   );
12 | }
13 | 
14 | export default Button;
```
## `web/src/components/category/ActivityGrid.js`
```
 1 | import React from 'react';
 2 | import { CategoryGridStyles } from '../../styles/category/CategoryGridStyles';
 3 | import ActivityItem from './ActivityItem';
 4 | 
 5 | function ActivityGrid({ activities }) {
 6 |   return (
 7 |     <CategoryGridStyles>
 8 |       {activities.map((item) => (
 9 |         <ActivityItem
10 |           key={item.id}
11 |           title={item.title}
12 |           description={item._rawDescription}
13 |           slug={item.slug}
14 |           image={item.coverImage}
15 |         />
16 |       ))}
17 |     </CategoryGridStyles>
18 |   );
19 | }
20 | 
21 | export default ActivityGrid;
```
## `web/src/components/category/ActivityItem.js`
```
 1 | import React from 'react';
 2 | import { GatsbyImage } from 'gatsby-plugin-image';
 3 | import Button from '../buttons/Button';
 4 | import { buttonTypes } from '../../constants/buttonTypes';
 5 | import { CategoryItemStyles } from '../../styles/category/CategoryItemStyles';
 6 | import { Title } from '../typography/Title';
 7 | import ConstrainedPortableText from '../ConstrainedPortableText';
 8 | 
 9 | function ActivityItem({ title, description, slug, image }) {
10 |   return (
11 |     <CategoryItemStyles>
12 |       {image?.asset?.gatsbyImageData && (
13 |         <div className="activity-image-container">
14 |           <GatsbyImage
15 |             image={image.asset.gatsbyImageData}
16 |             alt={image.alt || title}
17 |             className="activity-image"
18 |             objectFit="fill"
19 |           />
20 |         </div>
21 |       )}
22 |       <Title className="title">{title}</Title>
23 |       <div className="text">
24 |         <ConstrainedPortableText value={description} />
25 |       </div>
26 |       <Button to={`/services/${slug.current}`} variant={buttonTypes.outline}>
27 |         More
28 |       </Button>
29 |     </CategoryItemStyles>
30 |   );
31 | }
32 | 
33 | export default ActivityItem;
```
## `web/src/components/category/CategoryGrid.js`
```
 1 | import React from 'react';
 2 | import { CategoryGridStyles } from '../../styles/category/CategoryGridStyles';
 3 | import CategoryItem from './CategoryItem';
 4 | 
 5 | function CategoryGrid({ categories }) {
 6 |   return (
 7 |     <CategoryGridStyles>
 8 |       {categories.map((item) => (
 9 |         <CategoryItem
10 |           key={item.id}
11 |           title={item.title}
12 |           description={item._rawDescription}
13 |           slug={item.slug}
14 |         />
15 |       ))}
16 |     </CategoryGridStyles>
17 |   );
18 | }
19 | 
20 | export default CategoryGrid;
```
## `web/src/components/category/CategoryItem.js`
```
 1 | import React from 'react';
 2 | import MyPortableText from '../MyPortableText';
 3 | import Button from '../buttons/Button';
 4 | import { buttonTypes } from '../../constants/buttonTypes';
 5 | import { CategoryItemStyles } from '../../styles/category/CategoryItemStyles';
 6 | import { Title } from '../typography/Title';
 7 | 
 8 | function CategoryItem({ title, description, slug }) {
 9 |   return (
10 |     <CategoryItemStyles>
11 |       <Title className="title">{title}</Title>
12 |       <div className="text">
13 |         <MyPortableText value={description} />
14 |       </div>
15 |       <Button to={`/categories/${slug.current}`} variant={buttonTypes.outline}>
16 |         Explore
17 |       </Button>
18 |     </CategoryItemStyles>
19 |   );
20 | }
21 | 
22 | export default CategoryItem;
```
## `web/src/components/category/ObjectiveGrid.js`
```
 1 | import React from 'react';
 2 | import { CategoryGridStyles } from '../../styles/category/CategoryGridStyles';
 3 | import ObjectiveItem from './ObjectiveItem';
 4 | 
 5 | function ObjectiveGrid({ objectives }) {
 6 |   return (
 7 |     <CategoryGridStyles>
 8 |       {objectives.map((item) => (
 9 |         <ObjectiveItem key={item.id} description={item._rawDescription} />
10 |       ))}
11 |     </CategoryGridStyles>
12 |   );
13 | }
14 | 
15 | export default ObjectiveGrid;
```
## `web/src/components/category/ObjectiveItem.js`
```
 1 | import React from 'react';
 2 | import MyPortableText from '../MyPortableText';
 3 | import { CategoryItemStyles } from '../../styles/category/CategoryItemStyles';
 4 | 
 5 | function ObjectiveItem({ description }) {
 6 |   return (
 7 |     <CategoryItemStyles>
 8 |       <div className="text">
 9 |         <MyPortableText value={description} />
10 |       </div>
11 |     </CategoryItemStyles>
12 |   );
13 | }
14 | 
15 | export default ObjectiveItem;
```
## `web/src/components/category/ValueGrid.js`
```
 1 | import React from "react";
 2 | import { ValueGridStyles } from "../../styles/category/CategoryGridStyles";
 3 | import ValueItem from "./ValueItem";
 4 | 
 5 | function ValueGrid({ DiginotiveValues }) {
 6 |   return (
 7 |     <ValueGridStyles>
 8 |       {DiginotiveValues.map((item) => (
 9 |         <ValueItem key={item.id} description={item._rawDescription} />
10 |       ))}
11 |     </ValueGridStyles>
12 |   );
13 | }
14 | 
15 | export default ValueGrid;
```
## `web/src/components/category/ValueItem.js`
```
 1 | import React from 'react';
 2 | import MyPortableText from '../MyPortableText';
 3 | import { CategoryItemStyles } from '../../styles/category/CategoryItemStyles';
 4 | 
 5 | function ValueItem({ description }) {
 6 |   return (
 7 |     <CategoryItemStyles>
 8 |       <div className="text">
 9 |         <MyPortableText value={description} />
10 |       </div>
11 |     </CategoryItemStyles>
12 |   );
13 | }
14 | 
15 | export default ValueItem;
```
## `web/src/components/homePage/ContactSection.js`
```
  1 | import React, { useState } from "react";
  2 | import styled from "styled-components";
  3 | import { FaCheckCircle, FaChevronDown } from "react-icons/fa";
  4 | import { SectionTitle } from "../typography/Title";
  5 | import ParagraphText from "../typography/ParagraphText";
  6 | 
  7 | const ContactSectionStyles = styled.div`
  8 |   padding: 8rem 0;
  9 |   display: flex;
 10 |   justify-content: center;
 11 | 
 12 |   .quote-form-container {
 13 |     width: 100%;
 14 |     max-width: 800px;
 15 |     background: rgba(15, 23, 42, 0.4);
 16 |     backdrop-filter: blur(24px);
 17 |     -webkit-backdrop-filter: blur(24px);
 18 |     padding: 50px;
 19 |     border-radius: 24px;
 20 |     border: 1px solid rgba(255, 255, 255, 0.05);
 21 |     box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05);
 22 | 
 23 |     .form-grid {
 24 |       display: grid;
 25 |       grid-template-columns: 1fr 1fr;
 26 |       gap: 24px;
 27 |     }
 28 | 
 29 |     .full-width {
 30 |       grid-column: 1 / -1;
 31 |     }
 32 | 
 33 |     input, textarea {
 34 |       width: 100%;
 35 |       padding: 16px 20px;
 36 |       border: 1px solid rgba(255, 255, 255, 0.1);
 37 |       border-radius: 12px;
 38 |       background: rgba(3, 7, 18, 0.4);
 39 |       color: var(--white);
 40 |       font-size: 1.5rem;
 41 |       font-family: "Inter", sans-serif;
 42 |       transition: all 0.3s ease;
 43 |       outline: none;
 44 |       
 45 |       &::placeholder {
 46 |         color: rgba(255, 255, 255, 0.3);
 47 |       }
 48 |       
 49 |       &:focus {
 50 |         border-color: var(--primary);
 51 |         background: rgba(3, 7, 18, 0.6);
 52 |         box-shadow: 0 0 0 4px rgba(0, 229, 255, 0.15);
 53 |       }
 54 |     }
 55 | 
 56 |     .custom-select-container {
 57 |       position: relative;
 58 |       width: 100%;
 59 |       cursor: pointer;
 60 |       font-size: 1.5rem;
 61 |     }
 62 | 
 63 |     .select-trigger {
 64 |       display: flex;
 65 |       justify-content: space-between;
 66 |       align-items: center;
 67 |       padding: 16px 20px;
 68 |       background: rgba(3, 7, 18, 0.4);
 69 |       border: 1px solid rgba(255, 255, 255, 0.1);
 70 |       border-radius: 12px;
 71 |       color: rgba(255, 255, 255, 0.7);
 72 |       transition: all 0.3s ease;
 73 | 
 74 |       svg {
 75 |         width: 16px;
 76 |         height: 16px;
 77 |         min-width: 16px;
 78 |         color: var(--gray);
 79 |       }
 80 |     }
 81 | 
 82 |     .select-trigger.active {
 83 |       border-color: var(--primary);
 84 |       box-shadow: 0 0 0 4px rgba(0, 229, 255, 0.15);
 85 |     }
 86 | 
 87 |     .dropdown-menu {
 88 |       position: absolute;
 89 |       top: calc(100% + 8px);
 90 |       left: 0;
 91 |       width: 100%;
 92 |       background: rgba(15, 23, 42, 0.95);
 93 |       backdrop-filter: blur(20px);
 94 |       border: 1px solid rgba(255, 255, 255, 0.1);
 95 |       border-radius: 12px;
 96 |       z-index: 100;
 97 |       overflow: hidden;
 98 |       box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
 99 |     }
100 | 
101 |     .dropdown-item {
102 |       padding: 14px 20px;
103 |       color: var(--white-1);
104 |       transition: 0.2s;
105 |       border-bottom: 1px solid rgba(255, 255, 255, 0.05);
106 |       
107 |       &:last-child {
108 |         border-bottom: none;
109 |       }
110 |       
111 |       &:hover {
112 |         background: rgba(99, 102, 241, 0.2);
113 |         color: var(--primary);
114 |       }
115 |     }
116 | 
117 |     .submit-btn {
118 |       width: 100%;
119 |       background: linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%);
120 |       color: var(--white);
121 |       padding: 18px;
122 |       border: none;
123 |       border-radius: 12px;
124 |       font-size: 1.6rem;
125 |       font-weight: 700;
126 |       cursor: pointer;
127 |       transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
128 |       letter-spacing: 0.5px;
129 |       margin-top: 15px;
130 |       box-shadow: 0 4px 14px 0 rgba(99, 102, 241, 0.39);
131 | 
132 |       &:hover {
133 |         transform: translateY(-2px) scale(1.01);
134 |         box-shadow: 0 6px 20px rgba(99, 102, 241, 0.6);
135 |       }
136 |     }
137 | 
138 |     .success-message {
139 |       text-align: center;
140 |       padding: 40px 0;
141 |       .success-icon { font-size: 6rem; color: var(--primary); margin-bottom: 20px; }
142 |       h3 { font-size: 2.5rem; margin-bottom: 10px; color: var(--white); }
143 |       p { font-size: 1.6rem; color: var(--gray); margin-bottom: 30px; }
144 |       .reset-btn {
145 |         background: rgba(255, 255, 255, 0.03); 
146 |         color: white; 
147 |         border: 1px solid rgba(0, 229, 255, 0.4);
148 |         padding: 12px 24px; 
149 |         border-radius: 12px; 
150 |         cursor: pointer; 
151 |         font-size: 1.4rem;
152 |         transition: all 0.3s;
153 |         
154 |         &:hover {
155 |            background: rgba(0, 229, 255, 0.1);
156 |            border-color: var(--primary);
157 |         }
158 |       }
159 |     }
160 |   }
161 | 
162 |   @media only screen and (max-width: 768px) {
163 |     .quote-form-container {
164 |       padding: 30px 20px;
165 |       .form-grid { grid-template-columns: 1fr; }
166 |     }
167 |   }
168 | `;  
169 | 
170 | function ContactSection() {
171 |   const [isOpen, setIsOpen] = useState(false);
172 |   const [selectedService, setSelectedService] = useState("Select Required Service...");
173 |   const [isSubmitted, setIsSubmitted] = useState(false);
174 | 
175 |   const services = [
176 |     "Cybersecurity / MSSP",
177 |     "Custom Software Development",
178 |     "Web Hosting & Cloud",
179 |     "Commercial Printing",
180 |     "General IT Consultation",
181 |   ];
182 | 
183 |   const encode = (data) => {
184 |     return Object.keys(data)
185 |         .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
186 |         .join("&");
187 |   }
188 | 
189 |   const handleSubmit = e => {
190 |     e.preventDefault();
191 |     const form = e.target;
192 |     const formData = new FormData(form);
193 |     const data = Object.fromEntries(formData);
194 | 
195 |     fetch("/", {
196 |       method: "POST",
197 |       headers: { "Content-Type": "application/x-www-form-urlencoded" },
198 |       body: encode({ "form-name": "it-inquiry", ...data })
199 |     })
200 |       .then(() => setIsSubmitted(true))
201 |       .catch(error => alert(error));
202 |   };
203 | 
204 |   return (
205 |     <ContactSectionStyles id="contact-section">
206 |       <div className="quote-form-container">
207 |         {isSubmitted ? (
208 |           <div className="success-message">
209 |             <FaCheckCircle className="success-icon" />
210 |             <h3>Inquiry Received</h3>
211 |             <p>Our technical team will review your requirements and reach out shortly.</p>
212 |             <button onClick={() => setIsSubmitted(false)} className="reset-btn">Submit another inquiry</button>
213 |           </div>
214 |         ) : (
215 |           <>
216 |             <SectionTitle style={{marginBottom: "1rem"}}>Request a Technical Consultation</SectionTitle>
217 |             <ParagraphText style={{marginBottom: "3rem"}}>
218 |               Share your project details, and our engineers will architect a solution tailored to your enterprise.
219 |             </ParagraphText>
220 |             
221 |             <form name="it-inquiry" method="POST" data-netlify="true" onSubmit={handleSubmit}>
222 |               <input type="hidden" name="form-name" value="it-inquiry" />
223 |               
224 |               <div className="form-grid">
225 |                 <input type="text" name="name" placeholder="Full Name" required />
226 |                 <input type="text" name="company" placeholder="Company Name" required />
227 |                 <input type="email" name="email" placeholder="Corporate Email" required />
228 |                 <input type="tel" name="phone" placeholder="Phone Number" required />
229 |                 
230 |                 <div className="custom-select-container full-width">
231 |                   <div className={`select-trigger ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
232 |                     <span>{selectedService}</span>
233 |                     <FaChevronDown className="arrow" />
234 |                   </div>
235 |                   {isOpen && (
236 |                     <div className="dropdown-menu">
237 |                       {services.map((service) => (
238 |                         <div key={service} className="dropdown-item" onClick={() => { setSelectedService(service); setIsOpen(false); }}>
239 |                           {service}
240 |                         </div>
241 |                       ))}
242 |                     </div>
243 |                   )}
244 |                   <input type="hidden" name="service" value={selectedService} />
245 |                 </div>
246 | 
247 |                 <div className="full-width">
248 |                   <textarea name="message" placeholder="Project details, technical requirements, or current infrastructure challenges..." rows="5" required></textarea>
249 |                 </div>
250 |               </div>
251 | 
252 |               <button type="submit" className="submit-btn full-width">Initialize Consultation</button>
253 |             </form>
254 |           </>
255 |         )}
256 |       </div>
257 |     </ContactSectionStyles>
258 |   );
259 | }
260 | 
261 | export default ContactSection;
```
## `web/src/components/homePage/FeaturedBlogs.js`
```
 1 | import { graphql, useStaticQuery } from "gatsby";
 2 | import React from "react";
 3 | import { FeaturedBlogsStyles } from "../../styles/homePage/FeaturedBlogsStyles";
 4 | import BlogGrid from "../blog/BlogGrid";
 5 | import ParagraphText from "../typography/ParagraphText";
 6 | import { SectionTitle } from "../typography/Title";
 7 | 
 8 | function FeaturedBlogs() {
 9 |   const data = useStaticQuery(graphql`
10 |     {
11 |       allSanitySpotlight(filter: { _id: { eq: "spotlightItems" } }) {
12 |         nodes {
13 |           blogs {
14 |             ... on SanityBlog {
15 |               _type
16 |               id
17 |               title
18 |               publishedAt
19 |               slug {
20 |                 current
21 |               }
22 |               categories {
23 |                 title
24 |                 slug {
25 |                   current
26 |                 }
27 |               }
28 |               coverImage {
29 |                 alt
30 |                 asset {
31 |                   gatsbyImageData
32 |                 }
33 |               }
34 |             }
35 |             ... on SanityPublication {
36 |               _type
37 |               id
38 |               title
39 |               publishedAt: _createdAt
40 |               slug {
41 |                 current
42 |               }
43 |               coverImage {
44 |                 alt
45 |                 asset {
46 |                   gatsbyImageData
47 |                 }
48 |               }
49 |             }
50 |           }
51 |         }
52 |       }
53 |     }
54 |   `);
55 | 
56 |   const spotlightNode = data.allSanitySpotlight.nodes[0];
57 |   const rawBlogs = spotlightNode?.blogs || [];
58 | 
59 |   // Map the items and determine the URL prefix based on the Sanity Type
60 |   const spotlightBlogs = rawBlogs.map((item) => ({
61 |     ...item,
62 |     categories: item.categories || [],
63 |     prefix: item._type === "publication" ? "publications" : "spotlight",
64 |   }));
65 | 
66 |  return (
67 |       <FeaturedBlogsStyles>
68 |         <SectionTitle className="centre__text">
69 |           Intelligence & Case Studies
70 |         </SectionTitle>
71 |         <ParagraphText className="featuredBlogs__text" style={{margin: '0 auto 4rem auto', textAlign: 'center'}}>
72 |           Explore our latest insights, cybersecurity threat analyses, and software engineering case studies. See how we are actively redefining the digital landscape.
73 |         </ParagraphText>
74 |         <BlogGrid blogs={spotlightBlogs} />
75 |       </FeaturedBlogsStyles>
76 |     );
77 | }
78 | 
79 | export default FeaturedBlogs;
80 | 
```
## `web/src/components/homePage/HeroSection.js`
```
  1 | import React, { useState, useEffect } from "react";
  2 | import { StaticImage } from "gatsby-plugin-image";
  3 | import { Link } from "gatsby";
  4 | import { HeroSectionStyles } from "../../styles/homePage/HeroSectionStyles";
  5 | import ParagraphText from "../typography/ParagraphText";
  6 | import Button from "../buttons/Button";
  7 | 
  8 | function HeroSection() {
  9 |   const [currentImage, setCurrentImage] = useState(0);
 10 | 
 11 |   // Auto-rotate the images inside the SVG every 3.5 seconds
 12 |   useEffect(() => {
 13 |     const timer = setInterval(() => {
 14 |       setCurrentImage((prev) => (prev + 1) % 4);
 15 |     }, 3500);
 16 |     return () => clearInterval(timer);
 17 |   },[]);
 18 | 
 19 |   return (
 20 |     <HeroSectionStyles>
 21 |       <div className="container">
 22 |         <div className="hero__wrapper">
 23 |           {/* LEFT SIDE: Text */}
 24 |             <div className="left">
 25 |               <div className="badge">
 26 |                 <span style={{marginRight: '8px', display: 'flex', alignItems: 'center'}}><span style={{width: '8px', height: '8px', background: '#00E5FF', borderRadius: '50%', boxShadow: '0 0 10px #00E5FF'}}></span></span>
 27 |                 NEXT-GEN ENTERPRISE IT
 28 |               </div>
 29 |               <h1 className="hero__heading">
 30 |                 Enterprise-Grade IT. Scaled for SMMEs.
 31 |               </h1>
 32 |               <ParagraphText className="hero__text">
 33 |                 We architect secure, scalable, and high-performance digital infrastructure. From military-grade cybersecurity to bespoke software ecosystems, we power the next generation of business.
 34 |               </ParagraphText>
 35 |               <div style={{display: 'flex', gap: '15px', flexWrap: 'wrap'}}>
 36 |                 <Button to="#contact-section" tag="a" className="hero__button">
 37 |                   Initialize Consultation
 38 |                 </Button>
 39 |                 <Button to="/services" tag={Link} variant="outline" className="hero__button">
 40 |                   Explore Capabilities
 41 |                 </Button>
 42 |               </div>
 43 |             </div>
 44 | 
 45 |           {/* RIGHT SIDE: 3D GLASSMORPHIC SVG CAROUSEL */}
 46 |           <div className="right">
 47 |             <div className="svg-carousel-container">
 48 |               <svg
 49 |                 width="100%"
 50 |                 viewBox="0 0 310 432"
 51 |                 fill="none"
 52 |                 xmlns="http://www.w3.org/2000/svg"
 53 |               >
 54 |                 {/* Back Drop Shadow */}
 55 |                 <path
 56 |                   d="M9.29688 0.958984L241.912 60.0358C274.03 68.1926 300.066 101.668 300.066 134.805V371.805C300.066 404.942 274.03 425.193 241.912 417.036L67.4507 372.728C35.3332 364.571 9.29688 331.096 9.29688 297.959V0.958984Z"
 57 |                   fill="black"
 58 |                   fillOpacity="0.6"
 59 |                 />
 60 | 
 61 |                 {/* The Tilted Cyan/Blue Gradient Card */}
 62 |                 <path
 63 |                   d="M9.29688 0.958984L247.633 29.168C280.541 33.0628 307.217 63.0831 307.217 96.2202V333.22C307.217 366.357 280.541 390.063 247.633 386.168L68.881 365.011C35.9736 361.116 9.29688 331.096 9.29688 297.959V0.958984Z"
 64 |                   fill="url(#paint0_linear_sisizathu)"
 65 |                 />
 66 | 
 67 |                 {/* Glass Panel Masking the Images */}
 68 |                 <foreignObject x="11" y="8" width="288" height="364">
 69 |                   <div className="carousel-mask">
 70 |                     <div
 71 |                       className={`carousel-image ${currentImage === 0 ? "active" : ""}`}
 72 |                     >
 73 |                       <StaticImage
 74 |                         src="../../images/hero1.jpg"
 75 |                         alt="Cybersecurity"
 76 |                         loading="eager"
 77 |                         objectFit="fill"
 78 |                         imgStyle={{ objectFit: "fill" }}
 79 |                         style={{ width: "100%", height: "100%" }}
 80 |                       />
 81 |                     </div>
 82 |                     <div
 83 |                       className={`carousel-image ${currentImage === 1 ? "active" : ""}`}
 84 |                     >
 85 |                       <StaticImage
 86 |                         src="../../images/hero2.png"
 87 |                         alt="Software Engineering"
 88 |                         loading="lazy"
 89 |                         objectFit="fill"
 90 |                         imgStyle={{ objectFit: "fill" }}
 91 |                         style={{ width: "100%", height: "100%" }}
 92 |                       />
 93 |                     </div>
 94 |                     <div
 95 |                       className={`carousel-image ${currentImage === 2 ? "active" : ""}`}
 96 |                     >
 97 |                       <StaticImage
 98 |                         src="../../images/hero3.jpg"
 99 |                         alt="digital infrastructure"
100 |                         loading="lazy"
101 |                         objectFit="fill"
102 |                         imgStyle={{ objectFit: "fill" }}
103 |                         style={{ width: "100%", height: "100%" }}
104 |                       />
105 |                     </div>
106 |                     <div
107 |                       className={`carousel-image ${currentImage === 3 ? "active" : ""}`}
108 |                     >
109 |                       <StaticImage
110 |                         src="../../images/hero4.jpg"
111 |                         alt="Web Hosting"
112 |                         loading="lazy"
113 |                         objectFit="fill"
114 |                         imgStyle={{ objectFit: "fill" }}
115 |                         style={{ width: "100%", height: "100%" }}
116 |                       />
117 |                     </div>
118 | 
119 |                     <div className="glass-reflection-overlay"></div>
120 |                   </div>
121 |                 </foreignObject>
122 | 
123 |                 <defs>
124 |                   <linearGradient
125 |                     id="paint0_linear_sisizathu"
126 |                     x1="9.29688"
127 |                     y1="0.958984"
128 |                     x2="-32.3731"
129 |                     y2="353.027"
130 |                     gradientUnits="userSpaceOnUse"
131 |                   >
132 |                     <stop stopColor="#00AEEF" /> {/* Cyan */}
133 |                     <stop offset="1" stopColor="#007BFF" /> {/* Blue */}
134 |                   </linearGradient>
135 |                 </defs>
136 |               </svg>
137 |             </div>
138 |           </div>
139 |         </div>
140 |       </div>
141 |     </HeroSectionStyles>
142 |   );
143 | }
144 | 
145 | export default HeroSection;
```
## `web/src/components/homePage/HomeCategories.js`
```
 1 | import React from 'react';
 2 | import { graphql, useStaticQuery } from 'gatsby';
 3 | import CategoryGrid from '../category/CategoryGrid';
 4 | import { SectionTitle } from '../typography/Title';
 5 | import ParagraphText from '../typography/ParagraphText';
 6 | 
 7 | function HomeCategories() {
 8 |   const data = useStaticQuery(graphql`
 9 |     {
10 |       allSanityCategory(sort: { fields: _createdAt, order: DESC }, limit: 6) {
11 |         nodes {
12 |           id
13 |           title
14 |           slug { current }
15 |           _rawDescription
16 |           coverImage {
17 |             alt
18 |             asset { gatsbyImageData }
19 |           }
20 |         }
21 |       }
22 |     }
23 |   `);
24 | 
25 |   return (
26 |     <div style={{ padding: '6rem 0' }}>
27 |       <CategoryGrid categories={data.allSanityCategory.nodes} />
28 |     </div>
29 |   );
30 | }
31 | 
32 | export default HomeCategories;
```
## `web/src/components/homePage/PricingServices.js`
```
  1 | import React from 'react';
  2 | import styled from 'styled-components';
  3 | import { Link } from 'gatsby';
  4 | 
  5 | const PricingStyles = styled.section`
  6 |   position: relative;
  7 |   width: 100%;
  8 |   padding: 4rem 2rem;
  9 |   margin: 5rem 0;
 10 |   background: rgba(15, 23, 42, 0.2);
 11 |   border-radius: 40px;
 12 |   overflow: hidden;
 13 |   box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
 14 |   border: 1px solid rgba(255, 255, 255, 0.05);
 15 | 
 16 |   /* Abstract Glowing Background Blobs */
 17 |   .blob {
 18 |     position: absolute;
 19 |     filter: blur(100px);
 20 |     z-index: 0;
 21 |     border-radius: 50%;
 22 |   }
 23 |   .blob-1 {
 24 |     top: -10%;
 25 |     left: -10%;
 26 |     width: 450px;
 27 |     height: 450px;
 28 |     background: var(--secondary); /* Modern Indigo */
 29 |     opacity: 0.25;
 30 |   }
 31 |   .blob-2 {
 32 |     bottom: -10%;
 33 |     right: -10%;
 34 |     width: 500px;
 35 |     height: 500px;
 36 |     background: var(--primary); /* Electric Cyan */
 37 |     opacity: 0.15;
 38 |   }
 39 |   .blob-3 {
 40 |     top: 40%;
 41 |     left: 20%;
 42 |     width: 400px;
 43 |     height: 400px;
 44 |     background: #491EB8;
 45 |     opacity: 0.2;
 46 |   }
 47 | 
 48 |   .content {
 49 |     position: relative;
 50 |     z-index: 10;
 51 |     display: flex;
 52 |     flex-direction: column;
 53 |     gap: 4rem;
 54 |   }
 55 | 
 56 |   header {
 57 |     text-align: center;
 58 |   }
 59 |   header h2 {
 60 |     font-size: 1.2rem;
 61 |     letter-spacing: 4px;
 62 |     text-transform: uppercase;
 63 |     color: var(--primary);
 64 |     margin-bottom: 1rem;
 65 |     font-weight: 700;
 66 |   }
 67 |   header h1 {
 68 |     font-family: 'Poppins', sans-serif;
 69 |     font-size: clamp(3rem, 4vw, 4.2rem);
 70 |     line-height: 1.2;
 71 |     font-weight: 800;
 72 |     margin-bottom: 1.5rem;
 73 |     background: linear-gradient(135deg, #ffffff 40%, var(--primary));
 74 |     -webkit-background-clip: text;
 75 |     -webkit-text-fill-color: transparent;
 76 |   }
 77 |   header p {
 78 |     font-size: 1.6rem;
 79 |     color: var(--gray);
 80 |     max-width: 800px;
 81 |     margin: 0 auto;
 82 |   }
 83 | 
 84 |   .tiers {
 85 |     display: grid;
 86 |     grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
 87 |     gap: 2.5rem;
 88 |   }
 89 | 
 90 |   /* Sleek Glassmorphic Cards */
 91 |   .glass-card {
 92 |     background: rgba(15, 23, 42, 0.4);
 93 |     backdrop-filter: blur(20px);
 94 |     -webkit-backdrop-filter: blur(20px);
 95 |     border: 1px solid rgba(255, 255, 255, 0.05);
 96 |     border-radius: 24px;
 97 |     padding: 3.5rem 2.5rem;
 98 |     display: flex;
 99 |     flex-direction: column;
100 |     transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
101 |     position: relative;
102 |     overflow: hidden;
103 |   }
104 |   .glass-card:hover {
105 |     transform: translateY(-8px) scale(1.02);
106 |     box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(99, 102, 241, 0.15);
107 |     border-color: rgba(255, 255, 255, 0.1);
108 |     background: rgba(15, 23, 42, 0.6);
109 |   }
110 |   .glass-card::before {
111 |     content: '';
112 |     position: absolute;
113 |     top: 0;
114 |     left: 0;
115 |     right: 0;
116 |     height: 4px;
117 |     background: linear-gradient(90deg, var(--secondary), var(--primary));
118 |     opacity: 0;
119 |     transition: opacity 0.4s ease;
120 |   }
121 |   .glass-card:hover::before {
122 |     opacity: 1;
123 |   }
124 | 
125 |   .card-badge {
126 |     position: absolute;
127 |     top: 1.5rem;
128 |     right: 1.5rem;
129 |     padding: 0.5rem 1.2rem;
130 |     border-radius: 50px;
131 |     font-size: 1rem;
132 |     font-weight: 700;
133 |     text-transform: uppercase;
134 |     letter-spacing: 1px;
135 |     backdrop-filter: blur(10px);
136 |   }
137 |   .card-badge.cyan {
138 |     background: rgba(0, 229, 255, 0.08);
139 |     color: var(--primary);
140 |     border: 1px solid rgba(0, 229, 255, 0.2);
141 |   }
142 |   .card-badge.blue {
143 |     background: rgba(99, 102, 241, 0.1);
144 |     color: #818CF8;
145 |     border: 1px solid rgba(99, 102, 241, 0.3);
146 |   }
147 |   .card-badge.gold {
148 |     background: rgba(245, 158, 11, 0.1);
149 |     color: #FCD34D;
150 |     border: 1px solid rgba(245, 158, 11, 0.3);
151 |   }
152 | 
153 |   .glass-card h3 {
154 |     font-family: 'Poppins', sans-serif;
155 |     font-size: 2.2rem;
156 |     margin-bottom: 0.5rem;
157 |     margin-top: 1rem;
158 |     font-weight: 700;
159 |   }
160 |   .glass-card .target-audience {
161 |     font-size: 1.3rem;
162 |     color: var(--gray);
163 |     margin-bottom: 2rem;
164 |     font-weight: 400;
165 |     min-height: 4rem;
166 |   }
167 |   .glass-card .price {
168 |     font-size: 3.2rem;
169 |     font-weight: 800;
170 |     margin-bottom: 2.5rem;
171 |     display: flex;
172 |     align-items: baseline;
173 |     gap: 8px;
174 |     font-family: 'Poppins', sans-serif;
175 |     color: var(--white);
176 |   }
177 |   .glass-card .price span {
178 |     font-size: 1.4rem;
179 |     color: var(--gray);
180 |     font-weight: 500;
181 |   }
182 | 
183 |   .glass-card ul {
184 |     list-style: none;
185 |     margin-bottom: 3.5rem;
186 |     flex-grow: 1;
187 |   }
188 |   .glass-card ul li {
189 |     margin-bottom: 1.4rem;
190 |     display: flex;
191 |     align-items: flex-start;
192 |     gap: 12px;
193 |     font-size: 1.4rem;
194 |     color: rgba(255, 255, 255, 0.7);
195 |     line-height: 1.5;
196 |   }
197 |   .glass-card ul li::before {
198 |     content: '✓';
199 |     color: var(--primary);
200 |     font-weight: 900;
201 |   }
202 |   .glass-card ul li strong {
203 |     color: var(--white-1);
204 |     font-weight: 600;
205 |   }
206 | 
207 |   .btn {
208 |     display: inline-block;
209 |     padding: 1.2rem 2.4rem;
210 |     text-align: center;
211 |     border-radius: 12px;
212 |     font-size: 1.4rem;
213 |     font-weight: 600;
214 |     text-decoration: none;
215 |     cursor: pointer;
216 |     transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
217 |     border: none;
218 |   }
219 |   .btn-outline {
220 |     background: rgba(255, 255, 255, 0.03);
221 |     color: white;
222 |     border: 1px solid rgba(0, 229, 255, 0.4);
223 |   }
224 |   .btn-outline:hover {
225 |     background: rgba(0, 229, 255, 0.1);
226 |     transform: translateY(-2px);
227 |     border-color: var(--primary);
228 |     box-shadow: 0 6px 20px rgba(0, 229, 255, 0.15);
229 |   }
230 |   .btn-solid {
231 |     background: linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%);
232 |     color: white;
233 |     box-shadow: 0 4px 14px 0 rgba(99, 102, 241, 0.39);
234 |   }
235 |   .btn-solid:hover {
236 |     box-shadow: 0 6px 20px rgba(99, 102, 241, 0.6);
237 |     transform: translateY(-2px) scale(1.02);
238 |   }
239 | 
240 |   /* Marketing CTA Banner */
241 |   .marketing-banner {
242 |     background: linear-gradient(135deg, rgba(15, 23, 42, 0.6), rgba(99, 102, 241, 0.15));
243 |     border-radius: 24px;
244 |     padding: 5rem 3rem;
245 |     text-align: center;
246 |     border: 1px solid rgba(255, 255, 255, 0.05);
247 |     box-shadow: 0 20px 40px rgba(0,0,0,0.3);
248 |     backdrop-filter: blur(20px);
249 |   }
250 |   .marketing-banner h2 {
251 |     font-family: 'Poppins', sans-serif;
252 |     font-size: clamp(2.2rem, 3vw, 3rem);
253 |     font-weight: 800;
254 |     margin-bottom: 1.5rem;
255 |     color: var(--white);
256 |   }
257 |   .marketing-banner p {
258 |     font-size: 1.6rem;
259 |     margin-bottom: 3rem;
260 |     color: var(--gray);
261 |     max-width: 700px;
262 |     margin-left: auto;
263 |     margin-right: auto;
264 |     line-height: 1.6;
265 |   }
266 | 
267 |   @media (max-width: 900px) {
268 |     padding: 2rem;
269 |     .marketing-banner {
270 |       padding: 3rem 2rem;
271 |     }
272 |   }
273 | `;
274 | 
275 | function PricingServices() {
276 |   return (
277 |     <PricingStyles>
278 |       <div className="blob blob-1"></div>
279 |       <div className="blob blob-2"></div>
280 |       <div className="blob blob-3"></div>
281 | 
282 |       <div className="content">
283 |         <header>
284 |           <h2>Sisizathu Hub Architecture</h2>
285 |           <h1>DOMINATE YOUR DIGITAL LANDSCAPE.</h1>
286 |           <p>
287 |             In the modern economy, robust IT infrastructure isn't optional—it's your ultimate competitive advantage. We build highly scalable, secure assets that work 24/7 so you don't have to.
288 |           </p>
289 |         </header>
290 | 
291 |         <div className="tiers">
292 |           {/* Tier 1: Web Hosting */}
293 |           <div className="glass-card">
294 |             <div className="card-badge cyan">Starter</div>
295 |             <h3>Digital Foundation</h3>
296 |             <p className="target-audience">For SMMEs ready to establish a reliable digital footprint.</p>
297 |             <div className="price">R 100 <span>/ mo</span></div>
298 |             <ul>
299 |               <li><strong>High-Availability Hosting</strong> ensuring 99.9% uptime for your enterprise.</li>
300 |               <li><strong>2GB - 10GB Scalable Storage</strong> to grow seamlessly alongside your business.</li>
301 |               <li><strong>Commercial Printing Support</strong> for aligned physical and digital branding.</li>
302 |               <li><strong>Continuous Maintenance</strong> keeping your foundation rock-solid.</li>
303 |             </ul>
304 |             {/* Smooth scroll to the contact form at the bottom */}
305 |             <a href="#contact-section" className="btn btn-outline">Deploy Foundation</a>
306 |           </div>
307 | 
308 |           {/* Tier 2: Custom Software */}
309 |           <div className="glass-card">
310 |             <div className="card-badge blue">Most Popular</div>
311 |             <h3>The Growth Engine</h3>
312 |             <p className="target-audience">For businesses ready to automate and scale operations.</p>
313 |             <div className="price">Custom <span>Quote</span></div>
314 |             <ul>
315 |               <li><strong>Bespoke Software Solutions</strong> perfectly tailored to your unique workflows.</li>
316 |               <li><strong>CRM & ERP Modules</strong> (HR Payroll, Bulk Email, Invoice Management).</li>
317 |               <li><strong>Web & Mobile App Development</strong> reaching clients on every platform.</li>
318 |               <li><strong>Cloud Integrations</strong> that eliminate operational friction.</li>
319 |             </ul>
320 |             <a href="#contact-section" className="btn btn-solid">Architect Your Software</a>
321 |           </div>
322 | 
323 |           {/* Tier 3: Cybersecurity */}
324 |           <div className="glass-card">
325 |             <div className="card-badge gold">Elite Power</div>
326 |             <h3>Enterprise Security</h3>
327 |             <p className="target-audience">For ambitious brands requiring impenetrable defenses.</p>
328 |             <div className="price">Custom <span>Quote</span></div>
329 |             <ul>
330 |               <li><strong>AI-Driven Threat Detection</strong> monitoring your networks 24/7/365.</li>
331 |               <li><strong>Vulnerability Assessments</strong> & ethical hacking to patch cracks early.</li>
332 |               <li><strong>Rapid Incident Response</strong> to instantly contain and neutralize breaches.</li>
333 |               <li><strong>GDPR/POPIA Compliance</strong> ensuring complete legal data protection.</li>
334 |             </ul>
335 |             <a href="#contact-section" className="btn btn-outline">Secure Your Legacy</a>
336 |           </div>
337 |         </div>
338 | 
339 |         {/* Marketing Banner */}
340 |         <div className="marketing-banner">
341 |           <h2>DON'T LEAVE YOUR ENTERPRISE VULNERABLE.</h2>
342 |           <p>
343 |             Whether it's scalable web hosting, automated CRM systems, or military-grade cybersecurity protocols, Sisizathu Hub gives you the ultimate unfair advantage.
344 |           </p>
345 |           <a href="#contact-section" className="btn btn-solid" style={{ background: 'white', color: 'var(--darkBlue)', boxShadow: '0 5px 20px rgba(255,255,255,0.3)' }}>
346 |             Initialize Consultation Today
347 |           </a>
348 |         </div>
349 |       </div>
350 |     </PricingStyles>
351 |   );
352 | }
353 | 
354 | export default PricingServices;
```
## `web/src/components/homePage/TechMarquee.js`
```
  1 | import React, { useEffect, useState } from 'react';
  2 | import styled, { keyframes } from 'styled-components';
  3 | 
  4 | const scroll = keyframes`
  5 |   0% { transform: translate3d(0, 0, 0); }
  6 |   100% { transform: translate3d(-50%, 0, 0); }
  7 | `;
  8 | 
  9 | const MarqueeWrapper = styled.section`
 10 |   width: 100%;
 11 |   padding: 4rem 0;
 12 |   background: rgba(3, 7, 18, 0.3);
 13 |   border-top: 1px solid rgba(255, 255, 255, 0.03);
 14 |   border-bottom: 1px solid rgba(255, 255, 255, 0.03);
 15 |   overflow: hidden;
 16 |   position: relative;
 17 |   display: flex;
 18 |   align-items: center;
 19 | 
 20 |   &::before, &::after {
 21 |     content: '';
 22 |     position: absolute;
 23 |     top: 0;
 24 |     width: 20%;
 25 |     height: 100%;
 26 |     z-index: 2;
 27 |     pointer-events: none;
 28 |   }
 29 |   &::before {
 30 |     left: 0;
 31 |     background: linear-gradient(to right, var(--black-1), transparent);
 32 |   }
 33 |   &::after {
 34 |     right: 0;
 35 |     background: linear-gradient(to left, var(--black-1), transparent);
 36 |   }
 37 | 
 38 |   .marquee-track {
 39 |     display: flex;
 40 |     width: fit-content;
 41 |     animation: ${scroll} 40s linear infinite;
 42 |     gap: 6rem;
 43 |     padding-left: 6rem;
 44 |     align-items: center;
 45 |     will-change: transform; /* Force hardware acceleration */
 46 | 
 47 |     &:hover {
 48 |       animation-play-state: paused;
 49 |     }
 50 |   }
 51 | 
 52 |   .tech-card {
 53 |     display: flex;
 54 |     flex-direction: column;
 55 |     align-items: center;
 56 |     justify-content: center;
 57 |     gap: 1.5rem;
 58 |     min-width: 60px;
 59 |     transition: transform 0.3s ease;
 60 |     will-change: transform;
 61 |     
 62 |     img {
 63 |       width: 40px;
 64 |       height: 40px;
 65 |       object-fit: contain;
 66 |       opacity: 0.3;
 67 |       transition: all 0.3s ease;
 68 |     }
 69 | 
 70 |     span {
 71 |       font-size: 1.1rem;
 72 |       font-weight: 700;
 73 |       color: var(--gray);
 74 |       text-transform: uppercase;
 75 |       letter-spacing: 2px;
 76 |       opacity: 0;
 77 |       transform: translateY(10px);
 78 |       transition: all 0.3s ease;
 79 |       white-space: nowrap;
 80 |     }
 81 | 
 82 |     &:hover {
 83 |       transform: scale(1.1);
 84 |       img {
 85 |         opacity: 1;
 86 |       }
 87 |       span {
 88 |         opacity: 1;
 89 |         transform: translateY(0);
 90 |         color: var(--white);
 91 |       }
 92 |     }
 93 |   }
 94 | `;
 95 | 
 96 | export default function TechMarquee() {
 97 |   const [icons, setIcons] = useState([]);
 98 | 
 99 |   useEffect(() => {
100 |     try {
101 |       const context = require.context('../../images/svgs', false, /\.svg$/);
102 |       const paths = context.keys().map(key => ({
103 |         path: context(key),
104 |         name: key.split('/').pop().split('.')[0]
105 |       }));
106 |       
107 |       // Shuffle array and pick 15 items to prevent DOM overload
108 |       const shuffled = paths.sort(() => 0.5 - Math.random()).slice(0, 15);
109 |       setIcons(shuffled);
110 |     } catch (err) {
111 |       console.error("Marquee Icon Load Error:", err);
112 |     }
113 |   }, []);
114 | 
115 |   if (icons.length === 0) return null;
116 | 
117 |   // We triple the array to ensure seamless infinite scrolling
118 |   const displayIcons = [...icons, ...icons, ...icons];
119 | 
120 |   return (
121 |     <MarqueeWrapper>
122 |       <div className="marquee-track">
123 |         {displayIcons.map((item, index) => (
124 |           <div className="tech-card" key={index}>
125 |             <img src={item.path.default || item.path} alt={item.name} />
126 |             <span>{item.name}</span>
127 |           </div>
128 |         ))}
129 |       </div>
130 |     </MarqueeWrapper>
131 |   );
132 | }
```
## `web/src/components/homePage/TopCategories.js`
```
  1 | import { graphql, useStaticQuery } from "gatsby";
  2 | import React, { useState, useEffect, useRef } from "react";
  3 | import { TopCategoriesStyles } from "../../styles/homePage/TopCategoriesStyles";
  4 | import ActivityGrid from "../category/ActivityGrid";
  5 | import ParagraphText from "../typography/ParagraphText";
  6 | import { SectionTitle } from "../typography/Title";
  7 | import ValueGrid from "../category/ValueGrid";
  8 | import ObjectiveGrid from "../category/ObjectiveGrid";
  9 | import { FaShieldAlt, FaCode, FaServer, FaSync } from "react-icons/fa"; 
 10 | 
 11 | const initialCards =[
 12 |   {
 13 |     id: "security",
 14 |     title: "Uncompromising Security",
 15 |     text: "We deploy battle-tested threat detection and robust endpoint protection to ensure your enterprise data remains impervious to modern cyber threats.",
 16 |     theme: "theme-cyan",
 17 |     icon: <FaShieldAlt />
 18 |   },
 19 |   {
 20 |     id: "software",
 21 |     title: "Bespoke Development",
 22 |     text: "Our software architectures are engineered for scale. From CRM modules to high-performance web apps, we translate your business logic into code.",
 23 |     theme: "theme-dark",
 24 |     icon: <FaCode />
 25 |   },
 26 |   {
 27 |     id: "infrastructure",
 28 |     title: "Scalable Infrastructure",
 29 |     text: "High-availability web hosting packages tailored for SMMEs, providing the 99.9% uptime and bandwidth required for continuous digital operations.",
 30 |     theme: "theme-slate",
 31 |     icon: <FaServer />
 32 |   }
 33 | ];
 34 | 
 35 | function TopCategories() {
 36 |   const data = useStaticQuery(graphql`
 37 |     {
 38 |       allSanitySpotlight(filter: { _id: { eq: "spotlightItems" } }) {
 39 |         nodes {
 40 |           activity {
 41 |             id
 42 |             title
 43 |             slug { current }
 44 |             _rawDescription
 45 |             coverImage {
 46 |               alt
 47 |               asset { gatsbyImageData }
 48 |             }
 49 |           }
 50 |         }
 51 |       }
 52 |       allSanityObjective { nodes { id, _rawDescription } }
 53 |       allSanityValue { nodes { id, _rawDescription } }
 54 |     }
 55 |   `);
 56 | 
 57 |   const spotlightNode = data.allSanitySpotlight.nodes[0];
 58 |   const activities = spotlightNode?.activity ||[];
 59 |   const objectives = data.allSanityObjective?.nodes ||[];
 60 |   const DiginotiveValues = data.allSanityValue?.nodes || [];
 61 | 
 62 |   const [stackedCards, setStackedCards] = useState(initialCards);
 63 |   const [isAutoPlaying, setIsAutoPlaying] = useState(true);
 64 |   const autoPlayRef = useRef();
 65 | 
 66 |   const shuffle = () => {
 67 |     setStackedCards((prev) => {
 68 |       const newCards = [...prev];
 69 |       const firstCard = newCards.shift();
 70 |       newCards.push(firstCard);
 71 |       return newCards;
 72 |     });
 73 |   };
 74 | 
 75 |   useEffect(() => {
 76 |     if (isAutoPlaying) {
 77 |       autoPlayRef.current = setInterval(shuffle, 4000);
 78 |     }
 79 |     return () => clearInterval(autoPlayRef.current);
 80 |   }, [isAutoPlaying]);
 81 | 
 82 |   const handleManualClick = (id, e) => {
 83 |     e.stopPropagation();
 84 |     setIsAutoPlaying(false);
 85 |     setStackedCards((prev) => {
 86 |       const index = prev.findIndex((c) => c.id === id);
 87 |       if (index === prev.length - 1) return prev;
 88 |       const newCards = [...prev];
 89 |       const [clickedCard] = newCards.splice(index, 1);
 90 |       newCards.push(clickedCard);
 91 |       return newCards;
 92 |     });
 93 |   };
 94 | 
 95 |   return (
 96 |     <TopCategoriesStyles>
 97 |       
 98 |       <div className="card-stack-wrapper">
 99 |         <div className="card-stack-container">
100 |           {stackedCards.map((card, index) => {
101 |             const isTop = index === stackedCards.length - 1;
102 |             const offset = stackedCards.length - 1 - index;
103 |             
104 |             return (
105 |               <div
106 |                 key={card.id}
107 |                 className={`stacked-card ${card.theme} card-depth-${offset} ${isTop && isAutoPlaying ? 'pulse-hint' : ''}`}
108 |                 onClick={(e) => handleManualClick(card.id, e)}
109 |                 style={{
110 |                   zIndex: index,
111 |                   '--card-offset': offset,
112 |                   opacity: isTop ? 1 : 0.8,
113 |                 }}
114 |               >
115 |                 <div className="card-header">
116 |                   <h3>{card.title}</h3>
117 |                   <div className="card-icon">{card.icon}</div>
118 |                 </div>
119 |                 <div className="card-body">
120 |                   <p>{card.text}</p>
121 |                 </div>
122 |                 {isTop && (
123 |                   <div className="interaction-hint">
124 |                     <FaSync /> <span>{isAutoPlaying ? "Auto-Cycling" : "Interactive Mode"}</span>
125 |                   </div>
126 |                 )}
127 |                 {!isTop && <div className="card-click-overlay"></div>}
128 |               </div>
129 |             );
130 |           })}
131 |         </div>
132 |       </div>
133 | 
134 |       <SectionTitle className="centre__text">Our Values</SectionTitle>
135 |       <ValueGrid DiginotiveValues={DiginotiveValues} />
136 | 
137 |       <SectionTitle className="centre__text">Our Objectives</SectionTitle>
138 |       <ObjectiveGrid objectives={objectives} />
139 | 
140 |       <div style={{marginTop: "5rem"}}>
141 |         <SectionTitle className="centre__text">Core Capabilities</SectionTitle>
142 |         <ParagraphText className="centre__text" style={{maxWidth: "600px", margin: "0 auto"}}>
143 |           Catalyzing digital transformation through our impactful core technology pillars.
144 |         </ParagraphText>
145 |         <ActivityGrid activities={activities} />
146 |       </div>
147 |       
148 |     </TopCategoriesStyles>
149 |   );
150 | }
151 | 
152 | export default TopCategories;
```
## `web/src/components/search/SearchField.js`
```
 1 | import React from "react";
 2 | import { FiSearch } from "react-icons/fi";
 3 | import { SearchFieldStyles } from "../../styles/search/SearchFieldStyles";
 4 | 
 5 | function SearchField({ value, setValue, onFocus }) {
 6 |   return (
 7 |     <SearchFieldStyles>
 8 |       <input
 9 |         type="text"
10 |         placeholder="Search Sisizathu Hub"
11 |         value={value}
12 |         onChange={(e) => setValue(e.target.value)}
13 |         onFocus={onFocus && onFocus}
14 |       />
15 |       <FiSearch className="searchIcon" />
16 |     </SearchFieldStyles>
17 |   );
18 | }
19 | 
20 | export default SearchField;
```
## `web/src/components/search/SearchModal.js`
```
 1 | import React, { useContext, useEffect, useState } from 'react';
 2 | import { MdClose } from 'react-icons/md';
 3 | 
 4 | import { SearchModalContext } from '../../contexts/searchModalContext';
 5 | import { SearchModalStyles } from '../../styles/search/SearchModalStyles';
 6 | import ActionButton from '../buttons/ActionButton';
 7 | import SearchResult from './SearchResult';
 8 | import SearchField from './SearchField';
 9 | 
10 | function Search() {
11 |   const { isSearchModalOpen, closeSearchModal, searchIndexStore } = useContext(SearchModalContext);
12 |   const [searchQuery, setSearchQuery] = useState('');
13 | 
14 |   useEffect(() => {
15 |     if (isSearchModalOpen) {
16 |       document.body.style.overflow = 'hidden';
17 |       setSearchQuery('');
18 |     } else {
19 |       document.body.style.overflow = 'unset';
20 |     }
21 | 
22 |     // FIX: Failsafe cleanup for body overflow
23 |     return () => {
24 |       document.body.style.overflow = 'unset';
25 |     };
26 |   }, [isSearchModalOpen]);
27 | 
28 |   if (!isSearchModalOpen) return null;
29 | 
30 |   // Check if data is fully downloaded
31 |   const isLoaded = searchIndexStore && !searchIndexStore.isLoading;
32 | 
33 |   return (
34 |     <SearchModalStyles>
35 |       <div className="modal__container">
36 |         
37 |         {/* FIX: Keyboard accessibility for close button */}
38 |         <ActionButton 
39 |           className="close" 
40 |           onClick={closeSearchModal}
41 |           onKeyDown={(e) => {
42 |             if (e.key === 'Enter' || e.key === ' ') closeSearchModal();
43 |           }}
44 |           aria-label="Close Search"
45 |         >
46 |           <MdClose />
47 |         </ActionButton>
48 | 
49 |         {/* Removed onFocus prop as we no longer fetch on focus */}
50 |         <SearchField
51 |           value={searchQuery}
52 |           setValue={setSearchQuery}
53 |         />
54 | 
55 |         {searchQuery && isLoaded && (
56 |           <div className="search__result">
57 |             <SearchResult
58 |               searchQuery={searchQuery}
59 |               blogsIndexStore={searchIndexStore.blogs}
60 |               categoriesIndexStore={searchIndexStore.categories}
61 |               authorsIndexStore={searchIndexStore.authors}
62 |               activitiesIndexStore={searchIndexStore.activities}
63 |             />
64 |           </div>
65 |         )}
66 | 
67 |         {/* Optional: Add a small loading indicator if they type fast before download finishes */}
68 |         {searchQuery && !isLoaded && (
69 |            <div className="search__result">
70 |               <p style={{color: 'var(--gray)', fontSize: '1.4rem'}}>Loading search indexes...</p>
71 |            </div>
72 |         )}
73 | 
74 |       </div>
75 |     </SearchModalStyles>
76 |   );
77 | }
78 | 
79 | export default Search;
```
## `web/src/components/search/SearchResult.js`
```
 1 | import React from 'react';
 2 | import { useFlexSearch } from 'react-use-flexsearch';
 3 | import {
 4 |   AuthorSearchResultItem,
 5 |   BlogSearchResultItem,
 6 |   CategorySearchResultItem,
 7 |   ActivitySearchResultItem,
 8 | } from './SearchResultItem';
 9 | import ParagraphText from '../typography/ParagraphText';
10 | 
11 | function SearchResult({
12 |   searchQuery,
13 |   blogsIndexStore,
14 |   categoriesIndexStore,
15 |   authorsIndexStore,
16 |   activitiesIndexStore,
17 | }) {
18 |   const blogsResult = useFlexSearch(
19 |     searchQuery,
20 |     JSON.stringify(blogsIndexStore.index),
21 |     blogsIndexStore.store
22 |   );
23 |   const categoriesResult = useFlexSearch(
24 |     searchQuery,
25 |     JSON.stringify(categoriesIndexStore.index),
26 |     categoriesIndexStore.store
27 |   );
28 |   const authorsResult = useFlexSearch(
29 |     searchQuery,
30 |     JSON.stringify(authorsIndexStore.index),
31 |     authorsIndexStore.store
32 |   );
33 |   const activitiesResult = useFlexSearch(
34 |     searchQuery,
35 |     JSON.stringify(activitiesIndexStore.index),
36 |     activitiesIndexStore.store
37 |   );
38 | 
39 |   if (
40 |     blogsResult.length === 0 &&
41 |     categoriesResult.length === 0 &&
42 |     authorsResult.length === 0 &&
43 |     activitiesResult.length === 0
44 |   ) {
45 |     return <ParagraphText>No Result Found.</ParagraphText>;
46 |   }
47 | 
48 |   return (
49 |     <>
50 |       {blogsResult.length > 0 && (
51 |         <>
52 |           <ParagraphText>Spotlight</ParagraphText>
53 |           {blogsResult.map((result) => (
54 |             <BlogSearchResultItem key={result.id} blog={result} />
55 |           ))}
56 |         </>
57 |       )}
58 |       {categoriesResult.length > 0 && (
59 |         <>
60 |           <ParagraphText>Categories</ParagraphText>
61 |           {categoriesResult.map((result) => (
62 |             <CategorySearchResultItem key={result.id} category={result} />
63 |           ))}
64 |         </>
65 |       )}
66 |       {authorsResult.length > 0 && (
67 |         <>
68 |           <ParagraphText>Team</ParagraphText>
69 |           {authorsResult.map((result) => (
70 |             <AuthorSearchResultItem key={result.id} author={result} />
71 |           ))}
72 |         </>
73 |       )}
74 |       {activitiesResult.length > 0 && (
75 |         <>
76 |           <ParagraphText>Activities</ParagraphText>
77 |           {activitiesResult.map((result) => (
78 |             <ActivitySearchResultItem key={result.id} activity={result} />
79 |           ))}
80 |         </>
81 |       )}
82 |     </>
83 |   );
84 | }
85 | 
86 | export default SearchResult;
```
## `web/src/components/search/SearchResultItem.js`
```
 1 | import { GatsbyImage } from "gatsby-plugin-image";
 2 | import React, { useContext } from "react";
 3 | import { format } from "date-fns";
 4 | import { SearchResultItemStyles } from "../../styles/search/SearchResultItemStyles";
 5 | import ParagraphText from "../typography/ParagraphText";
 6 | import { Title } from "../typography/Title";
 7 | 
 8 | import { SearchModalContext } from "../../contexts/searchModalContext";
 9 | 
10 | function BlogSearchResultItem({ blog }) {
11 |   const { closeSearchModal } = useContext(SearchModalContext);
12 |   return (
13 |     <SearchResultItemStyles
14 |       to={`/spotlight/${blog.slug?.current}`} 
15 |       onClick={() => closeSearchModal()}
16 |     >
17 |       {/* Safely check if the image and asset exist */}
18 |       {blog.coverImage?.asset && (
19 |         <GatsbyImage
20 |           image={blog.coverImage.asset.gatsbyImageData}
21 |           alt={blog.coverImage.alt || blog.title}
22 |           className="img"
23 |         />
24 |       )}
25 |       <div>
26 |         <Title className="title">{blog.title}</Title>
27 |         <ParagraphText className="categoriesText">
28 |           {format(new Date(blog.publishedAt), "p, MMMM dd, yyyy")}
29 |         </ParagraphText>
30 |       </div>
31 |     </SearchResultItemStyles>
32 |   );
33 | }
34 | 
35 | function CategorySearchResultItem({ category }) {
36 |   const { closeSearchModal } = useContext(SearchModalContext);
37 |   return (
38 |     <SearchResultItemStyles
39 |       to={`/categories/${category.slug.current}`}
40 |       onClick={() => closeSearchModal()}
41 |     >
42 |       <Title className="title">{category.title}</Title>
43 |     </SearchResultItemStyles> 
44 |   );
45 | }
46 | 
47 | function AuthorSearchResultItem({ author }) {
48 |   const { closeSearchModal } = useContext(SearchModalContext);
49 |   return (
50 |     <SearchResultItemStyles
51 |       to={`/team/${author.slug.current}`}
52 |       onClick={() => closeSearchModal()}
53 |     >
54 |       {/* Safety check to prevent crash if image is missing */}
55 |       {author.profileImage && (
56 |         <GatsbyImage
57 |           image={author.profileImage.asset.gatsbyImageData}
58 |           alt={author.profileImage.alt || author.name}
59 |           className="authorProfileImg"
60 |         />
61 |       )}
62 |       <Title className="title">{author.name}</Title>
63 |     </SearchResultItemStyles>
64 |   );
65 | }
66 | 
67 | function ActivitySearchResultItem({ activity }) {
68 |   const { closeSearchModal } = useContext(SearchModalContext);
69 |   return (
70 |     <SearchResultItemStyles
71 |       to={`/services/${activity.slug.current}`}
72 |       onClick={() => closeSearchModal()}
73 |     >
74 |       <Title className="title">{activity.title}</Title>
75 |     </SearchResultItemStyles>
76 |   );
77 | }
78 | 
79 | export {
80 |   CategorySearchResultItem,
81 |   BlogSearchResultItem,
82 |   AuthorSearchResultItem,
83 |   ActivitySearchResultItem,
84 | };
```
## `web/src/components/seo.js`
```
 1 | import { graphql, useStaticQuery } from 'gatsby';
 2 | import { Helmet } from 'react-helmet';
 3 | import React from 'react';
 4 | import favicon from '../images/sisizathuhub.jpg'; // <-- Import your logo
 5 | 
 6 | const SEO = ({ title, description }) => {
 7 |   const { site } = useStaticQuery(graphql`
 8 |     {
 9 |       site {
10 |         siteMetadata {
11 |           title
12 |           description
13 |         }
14 |       }
15 |     }
16 |   `);
17 | 
18 |   const seo = {
19 |     title: title
20 |       ? `${title} - ${site.siteMetadata.title}`
21 |       : site.siteMetadata.title,
22 |     description: description || site.siteMetadata.description,
23 |   };
24 | 
25 |   return (
26 |     <Helmet title={seo.title}>
27 |       <meta name="description" content={seo.description} />
28 |       {/* Attach favicon to the browser tab */}
29 |       <link rel="icon" href={favicon} />
30 |     </Helmet>
31 |   );
32 | };
33 | 
34 | export default SEO;
```
## `web/src/components/typography/ParagraphText.js`
```
1 | import React from 'react';
2 | import { ParagraphTextStyles } from '../../styles/typography/ParagraphTextStyles';
3 | 
4 | function ParagraphText({ children, ...props }) {
5 |   return <ParagraphTextStyles {...props}>{children}</ParagraphTextStyles>;
6 | }
7 | 
8 | export default ParagraphText;
```
## `web/src/components/typography/Title.js`
```
 1 | import React from 'react';
 2 | import {
 3 |   SectionTitleStyles,
 4 |   TitleStyles,
 5 | } from '../../styles/typography/SectionTitleStyles';
 6 | 
 7 | export const SectionTitle = ({ children, tag, ...props }) => (
 8 |   <SectionTitleStyles as={tag} {...props}>
 9 |     {children}
10 |   </SectionTitleStyles>
11 | );
12 | 
13 | export const Title = ({ children, tag, ...props }) => (
14 |   <TitleStyles as={tag} {...props}>
15 |     {children}
16 |   </TitleStyles>
17 | );
```
## `web/src/constants/buttonTypes.js`
```
1 | export const buttonTypes = {
2 |   primary: 'primary',
3 |   secondary: 'secondary',
4 |   outline: 'outline',
5 | };
```
## `web/src/constants/menu.js`
```
1 | export const menu = [
2 |   { title: 'Home', path: '/' },
3 |   { title: 'Insights & News', path: '/spotlight' },
4 |   { title: 'Core Services', path: '/services' },
5 |   { title: 'Publications', path: '/publications' },
6 |   { title: 'About Us', path: '/team' },
7 | ];
```
## `web/src/constants/socialLinks.js`
```
 1 | import React from 'react';
 2 | import {
 3 |   FaFacebook,
 4 |   FaTwitter,
 5 |   FaPhoneSquareAlt,
 6 |   FaWhatsappSquare,
 7 |   FaLinkedin,
 8 | } from 'react-icons/fa';
 9 | 
10 | import { IoIosMailUnread } from 'react-icons/io';
11 | 
12 | export const socialLinks = [
13 |   {
14 |     name: 'telephone',
15 |     url: 'tel:+27565151490',
16 |     icon: <FaPhoneSquareAlt />,
17 |   },
18 |   {
19 |     name: 'mail',
20 |     url: 'mailto:info@sisizathuhub.co.za',
21 |     icon: <IoIosMailUnread />,
22 |   },
23 |   {
24 |     name: 'whatsapp',
25 |     url: `https://wa.me/27565151490?text=${encodeURIComponent(
26 |       "Hello, I would like to inquire about Sisizathu Hub's IT and Cybersecurity Solutions."
27 |     )}`,
28 |     icon: <FaWhatsappSquare />,
29 |   },
30 |   {
31 |     name: 'facebook',
32 |     url: 'https://www.facebook.com/sisizathuhub',
33 |     icon: <FaFacebook />,
34 |   },
35 |   {
36 |     name: 'twitter',
37 |     url: 'https://twitter.com/sisizathuhub',
38 |     icon: <FaTwitter />,
39 |   },
40 |   {
41 |     name: 'linkedin',
42 |     url: 'https://www.linkedin.com/company/sisizathuhub',
43 |     icon: <FaLinkedin />,
44 |   },
45 | ];
```
## `web/src/contexts/searchModalContext.js`
```
 1 | import React, { createContext, useMemo, useState } from 'react';
 2 | 
 3 | const SearchModalContext = createContext();
 4 | 
 5 | const SearchModalContextProvider = ({ children }) => {
 6 |   const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
 7 |   const [searchIndexStore, setSearchIndexStore] = useState(null); // NEW: Holds the fetched index data
 8 | 
 9 |   const initialValue = useMemo(
10 |     () => ({
11 |       isSearchModalOpen,
12 |       openSearchModal: () => {
13 |         setIsSearchModalOpen(true);
14 |       },
15 |       closeSearchModal: () => {
16 |         setIsSearchModalOpen(false);
17 |       },
18 |       searchIndexStore, // Expose state
19 |       setSearchIndexStore, // Expose setter
20 |     }),
21 |     [isSearchModalOpen, searchIndexStore]
22 |   );
23 | 
24 |   return (
25 |     <SearchModalContext.Provider value={initialValue}>
26 |       {children}
27 |     </SearchModalContext.Provider>
28 |   );
29 | };
30 | 
31 | export { SearchModalContext, SearchModalContextProvider };
```
## `web/src/pages/404.js`
```
 1 | import React from 'react';
 2 | import { Link } from 'gatsby';
 3 | import PageSpace from '../components/PageSpace';
 4 | import ParagraphText from '../components/typography/ParagraphText';
 5 | import { SectionTitle } from '../components/typography/Title';
 6 | import { NotFoundPageStyles } from '../styles/NotFoundPageStyles';
 7 | 
 8 | function NotFoundPage() {
 9 |   return (
10 |     <PageSpace>
11 |       <div className="container">
12 |         <NotFoundPageStyles>
13 |           <SectionTitle className="title">Server Response : 404</SectionTitle>
14 |           <ParagraphText>
15 |             Error Type - The page you are looking for is not found. <br /> Go
16 |             Back to{' '}
17 |             <Link to="/" className="link">
18 |               Home Page
19 |             </Link>
20 |             {/* add more Links */}
21 |           </ParagraphText>
22 |         </NotFoundPageStyles>
23 |       </div>
24 |     </PageSpace>
25 |   );
26 | }
27 | 
28 | export default NotFoundPage;
```
## `web/src/pages/index.js`
```
 1 | import React from "react";
 2 | import FeaturedBlogs from "../components/homePage/FeaturedBlogs";
 3 | import HeroSection from "../components/homePage/HeroSection";
 4 | import TopCategories from "../components/homePage/TopCategories";
 5 | import ContactSection from "../components/homePage/ContactSection";
 6 | import TechSphere from "../components/TechSphere"; 
 7 | import PricingServices from "../components/homePage/PricingServices";
 8 | import TechMarquee from "../components/homePage/TechMarquee";
 9 | import SectionDivider from "../components/SectionDivider"; 
10 | import HomeCategories from "../components/homePage/HomeCategories";
11 | import SEO from "../components/seo";
12 | 
13 | const IndexPage = () => (
14 |   <>
15 |     <SEO title="Sisizathu Hub Solutions | Enterprise IT" />
16 |     
17 |     <HeroSection />
18 |     
19 |     {/* Trust Bar right under Hero */}
20 |     <TechMarquee />
21 |     
22 |     <div className="container" style={{ marginTop: '5rem' }}>
23 |       <TopCategories />
24 |     </div>
25 | 
26 |     <div className="container" style={{ margin: '6rem auto' }}>
27 |       <TechSphere />
28 |     </div>
29 | 
30 |     <div className="container">
31 |       <FeaturedBlogs />
32 |     </div>    
33 | 
34 |     <div className="container">
35 |       <PricingServices />
36 |     </div>
37 | 
38 |     <SectionDivider />
39 | 
40 |     <div className="container">
41 |       <HomeCategories />
42 |     </div>
43 | 
44 |     <div className="container">
45 |       <ContactSection />
46 |     </div>
47 |   </>
48 | );
49 | 
50 | export default IndexPage;
```
## `web/src/styles/CustomImageStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const CustomImageStyles = styled.div`
 4 |   .custom-image {
 5 |     float: left; /* Forces text to wrap around the right side */
 6 |     width: 40%; 
 7 |     max-width: 400px;
 8 |     margin: 0.5rem 3rem 1.5rem 0; /* Margin on right/bottom to push text away */
 9 |     border-radius: 16px;
10 |     box-shadow: 0 10px 30px rgba(0,0,0,0.4);
11 |     shape-outside: margin-box; /* Allows text to contour nicely */
12 |   }
13 | 
14 |   @media (max-width: 768px) {
15 |     .custom-image {
16 |       float: none;
17 |       width: 100%;
18 |       max-width: 100%;
19 |       margin: 1rem 0 2rem 0;
20 |     }
21 |   }
22 | `;
```
## `web/src/styles/FooterStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const FooterStyles = styled.footer`
 4 |   padding: 6rem 0 3rem 0;
 5 |   text-align: center;
 6 |   background: var(--black-1);
 7 |   border-top: 1px solid rgba(255, 255, 255, 0.05);
 8 |   position: relative;
 9 |   
10 |   /* Creates a subtle glowing ambient edge at the top of the footer */
11 |   &::before {
12 |     content: '';
13 |     position: absolute;
14 |     top: 0;
15 |     left: 50%;
16 |     transform: translateX(-50%);
17 |     width: 60%;
18 |     height: 1px;
19 |     background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.5), transparent);
20 |   }
21 | 
22 |   .footer__text {
23 |     margin: 0 auto;
24 |     margin-top: 2rem;
25 |     max-width: 450px;
26 |     color: var(--gray);
27 |     line-height: 1.6;
28 |   }
29 |   .footer__menuList {
30 |     margin-top: 3rem;
31 |     li {
32 |       display: inline-block;
33 |       margin: 0 1.5rem;
34 |       a {
35 |         color: var(--white-1);
36 |         font-size: 1.5rem;
37 |         font-weight: 500;
38 |         transition: color 0.3s ease;
39 |         
40 |         &:hover {
41 |           color: var(--primary);
42 |         }
43 |       }
44 |     }
45 |   }
46 |   .footer__socialList {
47 |     margin-top: 2.5rem;
48 |     margin-bottom: 2.5rem;
49 |     li {
50 |       display: inline-block;
51 |       margin: 0 1rem;
52 |       a {
53 |         display: inline-flex;
54 |         align-items: center;
55 |         justify-content: center;
56 |         width: 40px;
57 |         height: 40px;
58 |         border-radius: 50%;
59 |         color: var(--gray);
60 |         background: rgba(255, 255, 255, 0.03);
61 |         border: 1px solid rgba(255, 255, 255, 0.05);
62 |         font-size: 1.8rem;
63 |         transition: all 0.3s ease;
64 |       }
65 |       :hover {
66 |         a {
67 |           color: var(--white);
68 |           background: rgba(99, 102, 241, 0.2);
69 |           border-color: rgba(99, 102, 241, 0.5);
70 |           transform: translateY(-3px);
71 |         }
72 |       }
73 |     }
74 |   }
75 |   .copyright {
76 |     margin-top: 1rem;
77 |     color: rgba(255, 255, 255, 0.4);
78 |     font-size: 1.3rem;
79 |   }
80 | `;
```
## `web/src/styles/GlobalStyles.js`
```
  1 | import { createGlobalStyle } from 'styled-components';
  2 | import bgImage from '../images/background.svg'; 
  3 | 
  4 | const GlobalStyles = createGlobalStyle`
  5 |   * {
  6 |     margin: 0;
  7 |     padding: 0;
  8 |     box-sizing: border-box;
  9 |   }
 10 | 
 11 |   :root {
 12 |     --primary: #00E5FF; /* Electric Cyan */
 13 |     --secondary: #6366F1; /* Modern Indigo */
 14 |     --darkBlue: #0F172A; /* Slate 900 */
 15 |     --darkPurple: #1A0B2E;
 16 |     --black-1: #030712; /* Ultra-dark background */
 17 |     --black-2: #0B1325;
 18 |     --white-1: #F8FAFC;
 19 |     --gray: #94A3B8;
 20 |     --grey: var(--gray);
 21 |     --white: #FFFFFF;
 22 |     --black: #000000;
 23 |   }
 24 | 
 25 |   html {
 26 |     font-size: 10px;
 27 |     scroll-behavior: smooth;
 28 |   }
 29 | 
 30 |   body {
 31 |     min-height: 100vh;
 32 |     line-height: 1.6;
 33 |     width: 100%;
 34 |     font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
 35 |     color: var(--white-1);
 36 |     -webkit-font-smoothing: antialiased;
 37 | 
 38 |     background-color: var(--black-1);
 39 |   }
 40 | 
 41 |   body::before {
 42 |     content: '';
 43 |     position: fixed;
 44 |     inset: 0;
 45 |     z-index: -1;
 46 |     pointer-events: none;
 47 |     
 48 |     background-image: 
 49 |       linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
 50 |       linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px),
 51 |       radial-gradient(circle at 15% 0%, rgba(99, 102, 241, 0.12) 0%, transparent 40%),
 52 |       radial-gradient(circle at 85% 100%, rgba(0, 229, 255, 0.1) 0%, transparent 40%),
 53 |       linear-gradient(to bottom, transparent, var(--black-1)),
 54 |       url(${bgImage});
 55 |       
 56 |     background-size: 
 57 |       60px 60px, 60px 60px,
 58 |       100% 100%, 100% 100%,
 59 |       100% 100%,            
 60 |       cover;                
 61 |     background-position: center center;
 62 |     background-repeat: no-repeat;
 63 |   }
 64 | 
 65 |   a {
 66 |     text-decoration: none;
 67 |     color: var(--white);
 68 |   }
 69 | 
 70 |   .container {
 71 |     max-width: 1200px;
 72 |     margin: 0 auto;
 73 |     width: 90%;
 74 |   }
 75 | 
 76 |   img,
 77 |   svg {
 78 |     height: 100%;
 79 |     width: 100%;
 80 |   }
 81 | 
 82 |   li,
 83 |   ul {
 84 |     list-style: none;
 85 |   }
 86 | 
 87 |   /* Global Animations */
 88 |   @keyframes fadeUp {
 89 |     from {
 90 |       opacity: 0;
 91 |       transform: translateY(30px);
 92 |     }
 93 |     to {
 94 |       opacity: 1;
 95 |       transform: translateY(0);
 96 |     }
 97 |   }
 98 | 
 99 |   @keyframes glowPulse {
100 |     0% {
101 |       box-shadow: 0 0 5px rgba(0, 229, 255, 0.2);
102 |     }
103 |     50% {
104 |       box-shadow: 0 0 20px rgba(0, 229, 255, 0.6);
105 |     }
106 |     100% {
107 |       box-shadow: 0 0 5px rgba(0, 229, 255, 0.2);
108 |     }
109 |   }
110 | `;
111 | 
112 | export default GlobalStyles;
```
## `web/src/styles/HeaderStyles.js`
```
  1 | import styled from 'styled-components';
  2 | 
  3 | export default styled.header`
  4 |   width: 100%;
  5 |   position: fixed; /* Sticky header */
  6 |   top: 0;
  7 |   left: 0;
  8 |   width: 100%;
  9 |   z-index: 1000;
 10 |   padding: 1.5rem 0;
 11 |   background: rgba(3, 7, 18, 0.6);
 12 |   backdrop-filter: blur(16px);
 13 |   -webkit-backdrop-filter: blur(16px);
 14 |   border-bottom: 1px solid rgba(255, 255, 255, 0.05);
 15 |   transition: all 0.3s ease-in-out;
 16 |   
 17 |   .header__container {
 18 |     display: flex;
 19 |     justify-content: space-between;
 20 |     align-items: center;
 21 |   }
 22 |   .nav__wrapper {
 23 |     ul {
 24 |       display: flex;
 25 |       align-items: center;
 26 |       justify-content: center;
 27 |       gap: 1rem;
 28 |       li {
 29 |         a {
 30 |           color: var(--gray);
 31 |           display: inline-block;
 32 |           text-decoration: none;
 33 |           font-size: 1.5rem;
 34 |           font-weight: 500;
 35 |           padding: 0.6rem 1.2rem;
 36 |           border-radius: 8px;
 37 |           transition: all 0.2s ease;
 38 |         }
 39 |         &:hover a {
 40 |           color: var(--white);
 41 |           background: rgba(255, 255, 255, 0.05);
 42 |         }
 43 |       }
 44 |     }
 45 |   }
 46 | 
 47 |   .searchIcon {
 48 |     cursor: pointer;
 49 |     font-size: 25px;
 50 |     .searchIcon__wrapper {
 51 |       border-radius: 6px;
 52 |       padding: 1rem;
 53 |       display: flex;
 54 |       align-items: center;
 55 |       justify-content: center;
 56 |       background-color: #0a2b63;
 57 |     }
 58 |   }
 59 |   .mobileMenuCloseBtn,
 60 |   .mobileNavBg,
 61 |   .mobileIcon,
 62 |   .mobileMenuBtn {
 63 |     display: none;
 64 |   }
 65 |   @media only screen and (max-width: 768px) {
 66 |     .mobileMenuCloseBtn,
 67 |     .mobileNavBg,
 68 |     .mobileIcon,
 69 |     .mobileMenuBtn {
 70 |       display: initial;
 71 |     }
 72 |     .nav__wrapper {
 73 |       nav {
 74 |         z-index: 1002;
 75 |         position: fixed;
 76 |         top: 0;
 77 |         right: 0;
 78 |         width: 80%;
 79 |         transform: translateX(100%);
 80 |         background-color: rgba(34, 11, 34, 0.95);
 81 |         height: 100vh;
 82 |         display: flex;
 83 |         align-items: center;
 84 |         justify-content: center;
 85 |         transition: 0.3s ease transform;
 86 |         ul {
 87 |           width: 90%;
 88 |           margin: 0 auto;
 89 |           flex-direction: column;
 90 |           li {
 91 |             display: block;
 92 |             margin: 0.5rem 0;
 93 |             &:hover {
 94 |               a {
 95 |                 background: var(--black-1);
 96 |               }
 97 |             }
 98 |             a {
 99 |               width: 100%;
100 |               padding: 0.5rem 1rem;
101 |               border-radius: 4px;
102 |             }
103 |             &.searchIcon {
104 |               display: none;
105 |             }
106 |           }
107 |         }
108 |         .mobileMenuCloseBtn {
109 |           color: crimson;
110 |           position: absolute;
111 |           top: 10px;
112 |           right: 10px;
113 |           border-color: crimson;
114 |           &:hover {
115 |             background-color: crimson;
116 |             color: var(--white);
117 |           }
118 |         }
119 |       }
120 |       &.open {
121 |         nav {
122 |           transform: translateX(0);
123 |         }
124 |       }
125 |       .mobileNavBg {
126 |         z-index: 1001;
127 |         position: fixed;
128 |         top: 0px;
129 |         left: 0px;
130 |         width: 100%;
131 |         height: 100%;
132 |         transition: opacity 0.6s linear 0s;
133 |         background: rgba(0, 0, 0, 0.5);
134 |       }
135 |     }
136 |     .mobileIcon {
137 |       display: flex;
138 |       gap: 1rem;
139 |     }
140 |     .mobileMenuBtn {
141 |       svg {
142 |         font-size: 2.5rem;
143 |       }
144 |     }
145 |   }
146 | `;
```
## `web/src/styles/HomePageStyles.js`
```
1 | import styled from 'styled-components';
2 | 
3 | export default styled.div`
4 |   color: red;
5 | `;
```
## `web/src/styles/LogoStyles.js`
```
 1 | import styled from 'styled-components';
 2 | import { Link } from 'gatsby';
 3 | 
 4 | export default styled(Link)`
 5 |   display: inline-block;
 6 |   max-width: 200px;
 7 |   svg {
 8 |     font-size: 3rem;
 9 |     path {
10 |       stroke: white;
11 |     }
12 |   }
13 | `;
```
## `web/src/styles/NotFoundPageStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const NotFoundPageStyles = styled.div`
 4 |   text-align: center;
 5 |   .title {
 6 |     font-size: 5rem;
 7 |   }
 8 |   .link {
 9 |     color: var(--primary);
10 |     text-decoration: none;
11 |     :hover {
12 |       text-decoration: underline;
13 |     }
14 |   }
15 | `;
```
## `web/src/styles/PageHeaderStyles.js`
```
1 | import styled from 'styled-components';
2 | 
3 | export const PageHeaderStyles = styled.div`
4 |   margin: 3rem 0;
5 |   max-width: 400px;
6 | `;
```
## `web/src/styles/PageSpaceStyles.js`
```
1 | import styled from 'styled-components';
2 | 
3 | export const PageSpaceStyles = styled.div`
4 |   padding-top: ${(props) => props.top || 100}px;
5 |   padding-bottom: ${(props) => props.bottom || 100}px;
6 | `;
```
## `web/src/styles/PaginationStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const PaginationStyles = styled.div`
 4 |   text-align: center;
 5 |   margin-top: 5rem;
 6 |   .icons {
 7 |     display: flex;
 8 |     align-items: center;
 9 |     justify-content: center;
10 |     gap: 1rem;
11 |     margin-bottom: 1rem;
12 |     a {
13 |       display: flex;
14 |       align-items: center;
15 |       justify-content: center;
16 |       font-size: 1.6rem;
17 |       background: var(--gray);
18 |       padding: 0.8rem;
19 |       border-radius: 4px;
20 |       svg {
21 |         padding: 0;
22 |         margin: 0;
23 |       }
24 |       &.disabled {
25 |         opacity: 0.2;
26 |         pointer-events: none;
27 |       }
28 |     }
29 |   }
30 | `;
```
## `web/src/styles/author/AuthorGridStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const AuthorGridStyles = styled.div`
 4 |   display: grid;
 5 |   margin-top: 3.5rem;
 6 |   display: grid;
 7 |   gap: 1rem;
 8 |   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
 9 |   @media only screen and (max-width: 768px) {
10 |     grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
11 |     gap: 2rem;
12 |   }
13 | `;
```
## `web/src/styles/author/AuthorItemStyles.js`
```
 1 | import { Link } from 'gatsby';
 2 | import styled from 'styled-components';
 3 | 
 4 | export const AuthorItemStyles = styled(Link)`
 5 |   background-color: var(--black-2);
 6 |   border-radius: 8px;
 7 |   padding: 1.5rem;
 8 |   gap: 1rem;
 9 |   display: flex;
10 |   align-items: center;
11 |   .profileImage {
12 |     height: 30px;
13 |     width: 30px;
14 |     border-radius: 50%;
15 |   }
16 | `;
```
## `web/src/styles/author/SingleAuthorStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const SingleAuthorStyles = styled.div`
 4 |   .author-header {
 5 |     text-align: center;
 6 |   }
 7 |   .profileImage {
 8 |     height: 150px;
 9 |     width: 150px;
10 |     margin: 0 auto;
11 |     border-radius: 50%;
12 |     margin-bottom: 2rem;
13 |   }
14 |   .name {
15 |     margin-bottom: 1rem;
16 |   }
17 |   .bio {
18 |     margin: 0 auto;
19 |     max-width: 500px;
20 |   }
21 |   .hr {
22 |     margin: 3rem 0;
23 |     color: var(--gray);
24 |   }
25 | `;
```
## `web/src/styles/blog/BlogGridStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const BlogGridStyles = styled.div`
 4 |   margin-top: 3.5rem;
 5 |   display: grid;
 6 |   gap: 5rem;
 7 |   grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
 8 |   @media only screen and (max-width: 768px) {
 9 |     grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
10 |     gap: 3rem;
11 |   }
12 | `;
```
## `web/src/styles/blog/BlogItemStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const BlogItemStyles = styled.div`
 4 |   display: flex;
 5 |   flex-direction: column;
 6 |   position: relative;
 7 |   
 8 |   /* SLEEK MODERN GLASS */
 9 |   background: rgba(15, 23, 42, 0.4);
10 |   backdrop-filter: blur(20px);
11 |   -webkit-backdrop-filter: blur(20px);
12 |   padding: 1.5rem;
13 |   border-radius: 20px;
14 |   border: 1px solid rgba(255, 255, 255, 0.05);
15 |   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
16 |   transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
17 |   overflow: hidden;
18 |   z-index: 1;
19 | 
20 |   /* HOVER EFFECTS */
21 |   &:hover {
22 |     transform: translateY(-8px);
23 |     box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(99, 102, 241, 0.15);
24 |     border-color: rgba(255, 255, 255, 0.1);
25 |     background: rgba(15, 23, 42, 0.6);
26 | 
27 |     .img [data-main-image] {
28 |       transform: scale(1.05);
29 |     }
30 |   }
31 | 
32 |   .img {
33 |     height: 220px;
34 |     margin-bottom: 2rem;
35 |     border-radius: 16px;
36 |     border: 1px solid rgba(255, 255, 255, 0.05);
37 |     overflow: hidden;
38 |     [data-main-image] {
39 |       transition: 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
40 |     }
41 |   }
42 | 
43 |   .title-link { text-decoration: none; }
44 |   .title {
45 |     font-size: 2.2rem;
46 |     margin-bottom: 1.5rem;
47 |     color: var(--white);
48 |     line-height: 1.3;
49 |   }
50 | 
51 |   .meta-container {
52 |     display: flex;
53 |     flex-direction: column;
54 |     gap: 0.8rem;
55 |     flex-grow: 1;
56 |   }
57 | 
58 |   .publishedAt, .categoriesText {
59 |     font-size: 1.3rem;
60 |     color: rgba(255, 255, 255, 0.6);
61 |     display: flex;
62 |     align-items: center;
63 |     gap: 0.8rem;
64 |     margin: 0;
65 |     
66 |     a {
67 |       color: rgba(255, 255, 255, 0.8);
68 |       &:hover { color: var(--primary); text-decoration: underline;}
69 |     }
70 |   }
71 | 
72 |   @media only screen and (max-width: 768px) {
73 |     padding: 1.5rem;
74 |     .title { font-size: 1.8rem; }
75 |     .img { height: 180px; }
76 |   }
77 | `;
```
## `web/src/styles/blog/SingleBlogStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const SingleBlogStyles = styled.div`
 4 |   max-width: 700px;
 5 |   margin: 0 auto;
 6 |   .blog-cover-image {
 7 |     height: 300px;
 8 |     margin-bottom: 2rem;
 9 |   }
10 |   .title {
11 |     margin-bottom: 1rem;
12 |     font-size: 2.5rem;
13 |   }
14 |   .publishedAt {
15 |     margin-bottom: 0.5rem;
16 |   }
17 |   .categoriesText,
18 |   .author,
19 |   .publishedAt {
20 |     margin-bottom: 0.5rem;
21 |     display: flex;
22 |     align-items: center;
23 |     justify-content: flex-start;
24 |     gap: 1rem;
25 |     svg {
26 |       height: 20px;
27 |       width: 20px;
28 |     }
29 |     a {
30 |       color: var(--gray);
31 |       &:hover {
32 |         text-decoration: underline;
33 |       }
34 |     }
35 |   }
36 |   .hr {
37 |     margin: 2rem 0;
38 |     color: var(--gray);
39 |   }
40 |   .body {
41 |     margin-top: 2rem;
42 |     h1,
43 |     h2,
44 |     h3,
45 |     h4 {
46 |       margin: 1rem 0;
47 |     }
48 |     .bodyImage {
49 |       margin: 2rem 0;
50 |     }
51 |     .bodyCode {
52 |       margin: 2rem 0;
53 |       font-size: 2rem;
54 |     }
55 |   }
56 | `;
```
## `web/src/styles/buttons/ActionButtonStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export default styled.div`
 4 |   cursor: pointer;
 5 |   border: 2px solid var(--primary);
 6 |   padding: 0.6rem;
 7 |   border-radius: 8px;
 8 |   color: var(--primary);
 9 |   transition-property: color, background-color;
10 |   transition: 0.3s ease;
11 |   display: flex;
12 |   align-items: center;
13 |   justify-content: center;
14 |   svg {
15 |     font-size: 2.5rem;
16 |   }
17 |   * {
18 |     pointer-events: none;
19 |   }
20 |   &:hover {
21 |     background-color: var(--primary);
22 |     color: var(--white-1);
23 |   }
24 |   @media only screen and (max-width: 768px) {
25 |     padding: 0.5rem;
26 |     svg {
27 |       font-size: 1.8rem;
28 |     }
29 |   }
30 | `;
```
## `web/src/styles/buttons/ButtonStyles.js`
```
 1 | import { Link } from 'gatsby';
 2 | import styled from 'styled-components';
 3 | import { buttonTypes } from '../../constants/buttonTypes';
 4 | 
 5 | export const ButtonStyles = styled(Link)`
 6 |   display: inline-block;
 7 |   cursor: pointer;
 8 |   outline: none;
 9 |   border: none;
10 |   padding: 1.2rem 2.4rem;
11 |   border-radius: 12px;
12 |   font-size: 1.5rem;
13 |   font-weight: 600;
14 |   letter-spacing: 0.5px;
15 |   transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
16 |   background: ${({ variant }) =>
17 |     variant === buttonTypes.primary
18 |       ? 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)'
19 |       : variant === buttonTypes.secondary
20 |       ? 'var(--white)'
21 |       : 'rgba(255, 255, 255, 0.03)'};
22 |   border: ${({ variant }) =>
23 |     variant === buttonTypes.outline ? '1px solid rgba(0, 229, 255, 0.4)' : '1px solid transparent'};
24 |   color: ${({ variant }) =>
25 |     variant === buttonTypes.secondary ? 'var(--black-1)' : 'var(--white)'};
26 |   backdrop-filter: ${({ variant }) => (variant === buttonTypes.outline ? 'blur(10px)' : 'none')};
27 |   box-shadow: ${({ variant }) =>
28 |     variant === buttonTypes.primary ? '0 4px 14px 0 rgba(99, 102, 241, 0.39)' : 'none'};
29 |   
30 |   &:hover {
31 |     transform: translateY(-2px) scale(1.02);
32 |     border-color: ${({ variant }) =>
33 |       variant === buttonTypes.outline ? 'var(--primary)' : 'transparent'};
34 |     box-shadow: ${({ variant }) =>
35 |       variant === buttonTypes.outline 
36 |       ? '0 0 20px rgba(0, 229, 255, 0.2)' 
37 |       : '0 6px 20px rgba(99, 102, 241, 0.6)'};
38 |   }
39 | 
40 |   @media only screen and (max-width: 768px) {
41 |     padding: 0.8rem 1.2rem;
42 |     font-size: 1.4rem;
43 |   }
44 | `;
```
## `web/src/styles/category/CategoryGridStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const CategoryGridStyles = styled.div`
 4 |   display: grid;
 5 |   margin-top: 3.5rem;
 6 |   display: grid;
 7 |   gap: 5rem;
 8 |   grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
 9 |   @media only screen and (max-width: 768px) {
10 |     grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
11 |     gap: 2rem;
12 |   }
13 | `;
14 | 
15 | export const ValueGridStyles = styled.div`
16 |   display: grid;
17 |   margin-top: 1rem;
18 |   gap: 1rem;
19 |   grid-template-columns: repeat(
20 |     auto-fit,
21 |     minmax(300px, 1fr)
22 |   ); /* Reduced the minimum width to 250px */
23 |   @media only screen and (max-width: 768px) {
24 |     grid-template-columns: repeat(
25 |       auto-fit,
26 |       minmax(150px, 1fr)
27 |     ); /* Adjusted for smaller screens */
28 |     gap: 2rem;
29 |   }
30 | `;
```
## `web/src/styles/category/CategoryItemStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const CategoryItemStyles = styled.div`
 4 |   .activity-image-container {
 5 |     width: 100%;
 6 |     height: 220px; /* Forces uniform height */
 7 |     margin-bottom: 2rem;
 8 |     border-radius: 12px;
 9 |     overflow: hidden;
10 |   }
11 | 
12 |   .activity-image {
13 |     width: 100%;
14 |     height: 100%;
15 |     object-fit: fill !important; 
16 |     
17 |     img {
18 |       object-fit: fill !important;
19 |     }
20 |     
21 |     transition: transform 0.4s ease;
22 |   }
23 | 
24 |   &:hover .activity-image {
25 |     transform: scale(1.05); /* Slight zoom on hover */
26 |   }
27 | 
28 |   /* PREMIUM FROSTED GLASS CARDS */
29 |   background: rgba(255, 255, 255, 0.02);
30 |   backdrop-filter: blur(20px);
31 |   -webkit-backdrop-filter: blur(20px);
32 |   padding: 3rem 2rem;
33 |   border-radius: 16px;
34 |   border: 1px solid rgba(255, 255, 255, 0.05);
35 |   border-top: 1px solid rgba(0, 174, 239, 0.3); /* Cyan edge highlight */
36 |   box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
37 |   transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
38 |   
39 |   display: flex;
40 |   flex-direction: column;
41 | 
42 |   &:hover {
43 |     transform: translateY(-10px);
44 |     box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
45 |     border-color: rgba(0, 174, 239, 0.6); /* Glowing cyan border on hover */
46 |   }
47 | 
48 |   .title {
49 |     margin-bottom: 1.5rem;
50 |     color: var(--white);
51 |   }
52 |   
53 |   .text-wrap-container, .text {
54 |     margin-bottom: 2.5rem;
55 |     color: var(--white-1);
56 |     flex-grow: 1;
57 |   }
58 | 
59 |   .card-image-wrapper, .custom-image {
60 |     width: 160px !important;
61 |     height: 160px !important;
62 |     float: left;
63 |     margin: 0 2rem 1rem 0;
64 |     border-radius: 10px;
65 |     overflow: hidden;
66 |     shape-outside: inset(0%);
67 |     border: 1px solid rgba(0, 174, 239, 0.3);
68 |     box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
69 |   }
70 | 
71 |   .button-container {
72 |     margin-top: auto; 
73 |     clear: both;
74 |     align-self: flex-start;
75 |   }
76 | 
77 |   @media only screen and (max-width: 768px) {
78 |     padding: 2.5rem 1.5rem;
79 |     .card-image-wrapper, .custom-image {
80 |       width: 130px !important;
81 |       height: 130px !important;
82 |       margin: 0 1.5rem 0.5rem 0;
83 |     }
84 |   }
85 | `;
```
## `web/src/styles/category/SingleCategoryStyles.js`
```
  1 | import styled, { keyframes } from 'styled-components';
  2 | 
  3 | /* Reusable Animations */
  4 | const pulseGlow = keyframes`
  5 |   0% { box-shadow: 0 0 15px rgba(0, 229, 255, 0.2); transform: scale(1); }
  6 |   100% { box-shadow: 0 0 40px rgba(0, 229, 255, 0.6); transform: scale(1.02); }
  7 | `;
  8 | 
  9 | const floatImage = keyframes`
 10 |   0% { transform: translateY(0); }
 11 |   50% { transform: translateY(-12px); }
 12 |   100% { transform: translateY(0); }
 13 | `;
 14 | 
 15 | export const SingleCategoryStyles = styled.div`
 16 |   
 17 |   /* ========================================================
 18 |      1. STYLES FOR SINGLE-ACTIVITY.JS (SERVICES)
 19 |      ======================================================== */
 20 |   .custom-page-header {
 21 |     display: flex;
 22 |     align-items: center;
 23 |     justify-content: space-between;
 24 |     gap: 6rem;
 25 |     padding: 2rem 0;
 26 | 
 27 |     .header-content {
 28 |       flex: 1;
 29 |       padding-right: 2rem;
 30 |     }
 31 | 
 32 |     .header-image-container {
 33 |       flex: 1;
 34 |       max-width: 45%;
 35 |       border-radius: 24px;
 36 |       overflow: hidden;
 37 |       animation: ${pulseGlow} 3s infinite alternate;
 38 |       border: 1px solid rgba(0, 229, 255, 0.3);
 39 |     }
 40 | 
 41 |     .modern-pulse-image {
 42 |       width: 100%;
 43 |       height: auto;
 44 |       object-fit: cover;
 45 |     }
 46 |   }
 47 | 
 48 |   .body-content::after {
 49 |     content: "";
 50 |     display: table;
 51 |     clear: both;
 52 |   }
 53 | 
 54 |   /* ========================================================
 55 |      2. NEW INNOVATIVE STYLES FOR SINGLE-CATEGORY.JS
 56 |      ======================================================== */
 57 |   .category-hero {
 58 |     display: grid;
 59 |     grid-template-columns: 1fr 1fr;
 60 |     gap: 5rem;
 61 |     align-items: center;
 62 |     
 63 |     /* Sleek Glassmorphic Container */
 64 |     background: rgba(15, 23, 42, 0.5);
 65 |     backdrop-filter: blur(24px);
 66 |     -webkit-backdrop-filter: blur(24px);
 67 |     border: 1px solid rgba(255, 255, 255, 0.05);
 68 |     border-radius: 30px;
 69 |     padding: 6rem 5rem;
 70 |     box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
 71 |     position: relative;
 72 |     overflow: hidden;
 73 |   }
 74 | 
 75 |   /* Neon Top Accent Line */
 76 |   .category-hero::before {
 77 |     content: '';
 78 |     position: absolute;
 79 |     top: 0;
 80 |     left: 0;
 81 |     width: 100%;
 82 |     height: 5px;
 83 |     background: linear-gradient(90deg, var(--secondary), var(--primary));
 84 |   }
 85 | 
 86 |   .category-title {
 87 |     font-size: clamp(3.2rem, 4vw, 4.5rem);
 88 |     font-family: 'Poppins', sans-serif;
 89 |     font-weight: 800;
 90 |     line-height: 1.15;
 91 |     margin-bottom: 2.5rem;
 92 |     background: linear-gradient(135deg, #ffffff 40%, var(--primary) 100%);
 93 |     -webkit-background-clip: text;
 94 |     -webkit-text-fill-color: transparent;
 95 |   }
 96 | 
 97 |   .category-description {
 98 |     font-size: 1.6rem;
 99 |     color: var(--gray);
100 |     line-height: 1.8;
101 |     
102 |     p { margin-bottom: 1.5rem; }
103 |   }
104 | 
105 |   .category-hero__image-wrapper {
106 |     border-radius: 20px;
107 |     overflow: hidden;
108 |     animation: ${floatImage} 6s ease-in-out infinite; /* Smooth hovering effect */
109 |     box-shadow: 0 20px 40px rgba(0,0,0,0.6);
110 |     border: 1px solid rgba(255, 255, 255, 0.1);
111 |     position: relative;
112 |     aspect-ratio: 4/3;
113 |   }
114 | 
115 |   /* Inner subtle glow over the image */
116 |   .category-hero__image-wrapper::after {
117 |     content: '';
118 |     position: absolute;
119 |     inset: 0;
120 |     border-radius: 20px;
121 |     box-shadow: inset 0 0 30px rgba(0, 229, 255, 0.2);
122 |     pointer-events: none;
123 |   }
124 | 
125 |   .category-cover-image {
126 |     width: 100%;
127 |     height: 100%;
128 |     object-fit: cover;
129 |   }
130 | 
131 |   /* --- POSTS SECTION --- */
132 |   .posts-section-title {
133 |     text-align: center;
134 |     margin-bottom: 1rem;
135 |   }
136 | 
137 |   .no-posts-msg {
138 |     text-align: center;
139 |     font-size: 1.6rem;
140 |     color: var(--gray);
141 |     margin-top: 3rem;
142 |     font-style: italic;
143 |   }
144 | 
145 |   /* ========================================================
146 |      RESPONSIVE QUERIES
147 |      ======================================================== */
148 |   @media only screen and (max-width: 900px) {
149 |     .category-hero {
150 |       grid-template-columns: 1fr;
151 |       padding: 4rem 3rem;
152 |       gap: 4rem;
153 |     }
154 |     .custom-page-header {
155 |       flex-direction: column-reverse;
156 |       gap: 3rem;
157 |       .header-content { padding-right: 0; }
158 |       .header-image-container { max-width: 100%; }
159 |     }
160 |   }
161 | 
162 |   @media only screen and (max-width: 600px) {
163 |     .category-hero {
164 |       padding: 3rem 2rem;
165 |     }
166 |   }
167 | `;
```
## `web/src/styles/homePage/FeaturedBlogsStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const FeaturedBlogsStyles = styled.div`
 4 |   padding: 5rem 0;
 5 |   .featuredBlogs__text {
 6 |     max-width: 450px;
 7 |   }
 8 |   .centre__text {
 9 |     text-align: center;
10 |   }
11 | `;
```
## `web/src/styles/homePage/HeroSectionStyles.js`
```
  1 | import styled from "styled-components";
  2 | 
  3 | export const HeroSectionStyles = styled.div`
  4 |   min-height: 90vh;
  5 |   display: flex;
  6 |   align-items: center;
  7 |   justify-content: center;
  8 |   position: relative;
  9 |   overflow: hidden;
 10 | 
 11 |   .hero__wrapper {
 12 |     width: 100%;
 13 |     display: grid;
 14 |     grid-template-columns: 1fr 1fr;
 15 |     gap: 50px;
 16 |     align-items: center;
 17 |     padding: 120px 0 60px 0;
 18 |   }
 19 | 
 20 |   .badge {
 21 |     display: inline-flex;
 22 |     align-items: center;
 23 |     background: rgba(0, 229, 255, 0.05);
 24 |     border: 1px solid rgba(0, 229, 255, 0.3);
 25 |     color: var(--primary);
 26 |     padding: 6px 16px;
 27 |     border-radius: 50px; /* Pill shape */
 28 |     font-weight: 600;
 29 |     font-size: 1.2rem;
 30 |     letter-spacing: 0.5px;
 31 |     margin-bottom: 24px;
 32 |     backdrop-filter: blur(10px);
 33 |   }
 34 | 
 35 |   .hero__heading {
 36 |     font-size: clamp(3.5rem, 5vw, 5.5rem);
 37 |     font-family: "Poppins", sans-serif;
 38 |     font-weight: 800;
 39 |     line-height: 1.1;
 40 |     letter-spacing: -1px;
 41 |     margin-bottom: 24px;
 42 |     background: linear-gradient(135deg, #ffffff 30%, var(--primary) 100%);
 43 |     -webkit-background-clip: text;
 44 |     -webkit-text-fill-color: transparent;
 45 |   }
 46 | 
 47 |   .hero__text {
 48 |     font-size: 1.6rem;
 49 |     color: var(--white-1);
 50 |     margin-bottom: 30px;
 51 |   }
 52 | 
 53 |   /* 3D SVG CAROUSEL STYLES */
 54 |   .right {
 55 |     display: flex;
 56 |     justify-content: center;
 57 |   }
 58 | 
 59 |   .svg-carousel-container {
 60 |     width: 100%;
 61 |     max-width: 500px; /* Increased from 355px to match previous size */
 62 |     margin: 0 auto;
 63 |     position: relative;
 64 |     animation: floatCard 6s ease-in-out infinite;
 65 |   }
 66 | 
 67 |   @keyframes floatCard {
 68 |     0% { transform: translateY(0px) rotate(0deg); }
 69 |     50% { transform: translateY(-12px) rotate(1deg); }
 70 |     100% { transform: translateY(0px) rotate(0deg); }
 71 |   }
 72 | 
 73 |   .carousel-mask {
 74 |     width: 100%;
 75 |     height: 100%;
 76 |     border-radius: 26px;
 77 |     overflow: hidden;
 78 |     position: relative;
 79 |     background: var(--black-1);
 80 |   }
 81 | 
 82 |   .carousel-image {
 83 |     position: absolute;
 84 |     inset: 0;
 85 |     opacity: 0;
 86 |     transform: translateX(60px) scale(0.8) rotate(-4deg);
 87 |     transition: all 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
 88 |     z-index: 1;
 89 |   }
 90 | 
 91 |   .carousel-image.active {
 92 |     opacity: 1;
 93 |     transform: translateX(0px) scale(1) rotate(0deg);
 94 |     z-index: 2;
 95 |   }
 96 | 
 97 |   .glass-reflection-overlay {
 98 |     position: absolute;
 99 |     inset: 0;
100 |     background: linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 50%);
101 |     border: 1.5px solid rgba(0, 174, 239, 0.5); /* Cyan border */
102 |     border-radius: 26px;
103 |     pointer-events: none;
104 |     z-index: 3;
105 |     box-shadow: inset 0 0 25px rgba(0,0,0,0.6);
106 |   }
107 | 
108 |   @media only screen and (max-width: 768px) {
109 |     .hero__wrapper {
110 |       grid-template-columns: 1fr; 
111 |       padding-top: 100px;
112 |     }
113 |     .hero__heading {
114 |       font-size: 3.5rem;
115 |     }
116 |   }
117 | `;
```
## `web/src/styles/homePage/TopCategoriesStyles.js`
```
  1 | import styled, { keyframes } from 'styled-components';
  2 | 
  3 | const wiggle = keyframes`
  4 |   0% { transform: rotate(0deg); }
  5 |   25% { transform: rotate(1deg); }
  6 |   75% { transform: rotate(-1deg); }
  7 |   100% { transform: rotate(0deg); }
  8 | `;
  9 | 
 10 | export const TopCategoriesStyles = styled.div`
 11 |   padding: 5rem 0;
 12 |   overflow: hidden;
 13 | 
 14 |   .card-stack-wrapper {
 15 |     display: flex;
 16 |     justify-content: center;
 17 |     padding: 2rem 0 10rem 0;
 18 |     perspective: 1000px;
 19 |   }
 20 | 
 21 |   .card-stack-container {
 22 |     position: relative;
 23 |     width: 100%;
 24 |     max-width: 750px;
 25 |     height: 380px;
 26 |   }
 27 | 
 28 |   .stacked-card {
 29 |     position: absolute;
 30 |     inset: 0;
 31 |     border-radius: 30px;
 32 |     padding: 40px;
 33 |     transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
 34 |     box-shadow: -15px 20px 50px rgba(0, 0, 0, 0.7);
 35 |     display: flex;
 36 |     flex-direction: column;
 37 |     border: 1px solid rgba(255, 255, 255, 0.1);
 38 |     
 39 |     transform: 
 40 |         translate(calc(var(--card-offset) * 60px), calc(var(--card-offset) * 20px)) 
 41 |         rotate(calc(var(--card-offset) * -2deg))
 42 |         scale(calc(1 - var(--card-offset) * 0.05));
 43 |     cursor: pointer;
 44 |   }
 45 | 
 46 |   .pulse-hint {
 47 |     animation: ${wiggle} 4s ease-in-out infinite;
 48 |   }
 49 | 
 50 |   .interaction-hint {
 51 |     position: absolute;
 52 |     bottom: 20px;
 53 |     right: 30px;
 54 |     font-size: 0.9rem;
 55 |     text-transform: uppercase;
 56 |     letter-spacing: 2px;
 57 |     opacity: 0.5;
 58 |     display: flex;
 59 |     align-items: center;
 60 |     gap: 8px;
 61 |     svg { width: 12px; height: 12px; animation: spin 4s linear infinite; }
 62 |   }
 63 | 
 64 |   @keyframes spin { 100% { transform: rotate(360deg); } }
 65 | 
 66 |   /* --- TECH GRADIENTS --- */
 67 |   .theme-cyan {
 68 |     background: linear-gradient(145deg, var(--primary) 0%, var(--secondary) 100%);
 69 |     color: #fff;
 70 |     .card-icon { background: rgba(0,0,0,0.2); color: #fff; }
 71 |     .interaction-hint { color: #fff; }
 72 |   }
 73 | 
 74 |   .theme-dark {
 75 |     background: linear-gradient(145deg, #1a1a1c 0%, #050505 100%);
 76 |     border: 1px solid rgba(0, 174, 239, 0.4);
 77 |     color: #fff;
 78 |     .card-icon { background: var(--primary); color: #000; }
 79 |   }
 80 | 
 81 |   .theme-slate {
 82 |     background: linear-gradient(145deg, #2e2e35 0%, #1c1c1f 100%);
 83 |     color: #fff;
 84 |     .card-icon { background: rgba(0, 174, 239, 0.2); color: var(--primary); }
 85 |   }
 86 | 
 87 |   .card-depth-1 { filter: brightness(0.7); }
 88 |   .card-depth-2 { filter: brightness(0.4); }
 89 | 
 90 |   .card-header {
 91 |     display: flex;
 92 |     justify-content: space-between;
 93 |     align-items: center;
 94 |   }
 95 |   .card-header h3 { font-size: 2.4rem; font-weight: 800; }
 96 |   .card-icon { width: 50px; height: 50px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.8rem;}
 97 |   .card-body p { font-size: 1.6rem; line-height: 1.6; margin-top: 20px; }
 98 | 
 99 |   .centre__text { text-align: center; }
100 | 
101 |   @media only screen and (max-width: 768px) {
102 |     .card-stack-wrapper { padding: 2rem 0 10rem 0; }
103 |     .card-stack-container { height: 480px; max-width: 85%; }
104 |     .stacked-card {
105 |       transform: 
106 |         translateY(calc(var(--card-offset) * 60px)) 
107 |         translateX(calc(var(--card-offset) * -10px))
108 |         rotate(calc(var(--card-offset) * 3deg)) 
109 |         scale(calc(1 - var(--card-offset) * 0.06));
110 |       padding: 30px;
111 |     }
112 |     .card-header h3 { font-size: 1.8rem; }
113 |     .card-body p { font-size: 1.4rem; }
114 |   }
115 | `;
```
## `web/src/styles/search/SearchFieldStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const SearchFieldStyles = styled.label`
 4 |   position: relative;
 5 |   width: 100%;
 6 |   input {
 7 |     width: 100%;
 8 |     font-size: 1.8rem;
 9 |     padding: 1rem;
10 |     border-radius: 4px;
11 |     color: var(--darkBlue);
12 |     font-family: Poppins;
13 |     border: none;
14 |     outline: none;
15 |     &:focus {
16 |       outline: 3px solid var(--secondary);
17 |     }
18 |   }
19 |   .searchIcon {
20 |     position: absolute;
21 |     width: 20px;
22 |     height: 20px;
23 |     right: 10px;
24 |     top: 50%;
25 |     transform: translateY(-50%);
26 |     color: #048B63;
27 |   }
28 |   @media only screen and (max-width: 768px) {
29 |     input {
30 |       font-size: 1.6rem;
31 |       padding: 0.6rem;
32 |       &:focus {
33 |         outline: 2px solid var(--secondary);
34 |       }
35 |     }
36 |   }
37 | `;
```
## `web/src/styles/search/SearchModalStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const SearchModalStyles = styled.div`
 4 |   position: fixed;
 5 |   z-index: 2000;
 6 |   min-height: 100vh;
 7 |   width: 100%;
 8 |   background-color: #000000bd;
 9 |   .modal__container {
10 |     position: absolute;
11 |     left: 50%;
12 |     transform: translateX(-50%);
13 |     top: 100px;
14 |     max-height: calc(100% - 150px);
15 |     width: 90%;
16 |     max-width: 500px;
17 |     background-color: var(--black-1);
18 |     padding: 2rem;
19 |     border-radius: 4px;
20 |     display: flex;
21 |     align-items: center;
22 |     justify-content: center;
23 |     flex-direction: column;
24 |     .close {
25 |       position: absolute;
26 |       transform: translateY(-100%);
27 |       top: -10px;
28 |       right: 0;
29 |       border-color: #1f1f47;
30 |       color: crimson;
31 |       &:hover {
32 |         background-color: crimson;
33 |         color: var(--white);
34 |       }
35 |     }
36 |     .search__result {
37 |       margin-top: 2rem;
38 |       display: flex;
39 |       flex-direction: column;
40 |       gap: 1rem;
41 |       width: 100%;
42 | 
43 |       overflow-y: auto;
44 |     }
45 |   }
46 |   @media only screen and (max-width: 768px) {
47 |     .modal__container {
48 |       padding: 1rem;
49 |     }
50 |   }
51 | `;
```
## `web/src/styles/search/SearchResultItemStyles.js`
```
 1 | import { Link } from 'gatsby';
 2 | import styled from 'styled-components';
 3 | 
 4 | export const SearchResultItemStyles = styled(Link)`
 5 |   width: 100%;
 6 |   background-color: #1c3803;
 7 |   padding: 0.8rem;
 8 |   display: flex;
 9 |   align-items: center;
10 |   justify-content: flex-start;
11 |   gap: 1rem;
12 |   border-radius: 8px;
13 |   .img {
14 |     width: 50px;
15 |     height: 40px;
16 |     border-radius: 4px;
17 |   }
18 |   .title {
19 |     font-size: 1.6rem;
20 |   }
21 |   .categoriesText {
22 |     font-size: 1.3rem;
23 |     a {
24 |       color: var(--grey);
25 |       &:hover {
26 |         text-decoration: underline;
27 |       }
28 |     }
29 |   }
30 |   .authorProfileImg {
31 |     width: 30px;
32 |     height: 30px;
33 |     border-radius: 50%;
34 |   }
35 | `;
```
## `web/src/styles/typography/ParagraphTextStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const ParagraphTextStyles = styled.p`
 4 |   font-family: 'Inter', sans-serif;
 5 |   color: var(--grey);
 6 |   font-size: 1.6rem;
 7 |   line-height: 1.5;
 8 |   @media only screen and (max-width: 768px) {
 9 |     font-size: 1.4rem;
10 |   }
11 | `;
```
## `web/src/styles/typography/SectionTitleStyles.js`
```
 1 | import styled from 'styled-components';
 2 | 
 3 | export const SectionTitleStyles = styled.h2`
 4 |   font-size: 3rem;
 5 |   font-family: 'Poppins', sans-serif;
 6 |   font-weight: 600;
 7 |   color: var(--primary);
 8 |   @media only screen and (max-width: 768px) {
 9 |     font-size: 2.5rem;
10 |   }
11 | `;
12 | export const TitleStyles = styled.h2`
13 |   font-size: 2rem;
14 |   font-family: 'Poppins', sans-serif;
15 |   font-weight: 600;
16 |   @media only screen and (max-width: 768px) {
17 |     font-size: 1.8rem;
18 |   }
19 | `;
```
## `web/src/templates/activity-list.js`
```
 1 | import React from "react";
 2 | import { graphql } from "gatsby";
 3 | import PageSpace from "../components/PageSpace";
 4 | import SEO from "../components/seo";
 5 | import PageHeader from "../components/PageHeader";
 6 | import ActivityGrid from "../components/category/ActivityGrid";
 7 | import Pagination from "../components/Pagination";
 8 | 
 9 | export const ActivityListQuery = graphql`
10 |   query activitiesQuery($limit: Int!, $offset: Int!) {
11 |     allSanityActivity(
12 |       sort: { fields: _createdAt, order: DESC }
13 |       limit: $limit
14 |       skip: $offset
15 |     ) {
16 |       nodes {
17 |         id
18 |         title
19 |         slug {
20 |           current
21 |         }
22 |         _rawDescription
23 |       }
24 |     }
25 |   }
26 | `;
27 | 
28 | function Activity({ data, pageContext }) {
29 |   const { currentPage, numberOfPages } = pageContext;
30 |   const activities = data.allSanityActivity.nodes;
31 | 
32 |   return (
33 |     <>
34 |       <SEO title="Core Services" />
35 |       <PageSpace top={80} bottom={100}>
36 |         <div className="container">
37 |           <PageHeader
38 |             title="Core Services & R&D"
39 |             description="Sisizathu Hub specializes in architecting highly scalable, bespoke digital ecosystems that map perfectly to our clients' unique operational DNA."
40 |           />
41 |           <ActivityGrid activities={activities} />
42 |           {numberOfPages > 1 && (
43 |             <Pagination
44 |               currentPage={currentPage}
45 |               numberOfPages={numberOfPages}
46 |               baseURL="/services"
47 |             />
48 |           )}
49 |         </div>
50 |       </PageSpace>
51 |     </>
52 |   );
53 | }
54 | 
55 | export default Activity;
```
## `web/src/templates/author-list.js`
```
 1 | import { graphql } from 'gatsby';
 2 | import React from 'react';
 3 | import AuthorGrid from '../components/author/AuthorGrid';
 4 | import PageHeader from '../components/PageHeader';
 5 | import PageSpace from '../components/PageSpace';
 6 | import Pagination from '../components/Pagination';
 7 | import SEO from '../components/seo';
 8 | 
 9 | export const AuthorsQuery = graphql`
10 |   query authorQuery($limit: Int!, $offset: Int!) {
11 |     allSanityAuthor(limit: $limit, skip: $offset) {
12 |       nodes {
13 |         id
14 |         name
15 |         slug {
16 |           current
17 |         }
18 |         profileImage {
19 |           alt
20 |           asset {
21 |             gatsbyImageData
22 |           }
23 |         }
24 |       }
25 |     }
26 |   }
27 | `;
28 | 
29 | function AuthorList({ data, pageContext }) {
30 |   const authors = data.allSanityAuthor.nodes;
31 |   const { currentPage, numberOfPages } = pageContext;
32 | 
33 |   return (
34 |     <PageSpace top={80} bottom={100}>
35 |       <SEO title="About Us & Our Team" />
36 |       <div className="container">
37 |         <PageHeader
38 |           title="About Us"
39 |           description="Our multidisciplinary team of experts spans research, engineering, finance, operations, and governance. We represent exactly the kind of home-grown innovation institution that drives digital transformation."
40 |         />
41 |         <AuthorGrid authors={authors} />
42 |         {numberOfPages > 1 && (
43 |           <Pagination
44 |             baseURL="/team"
45 |             currentPage={currentPage}
46 |             numberOfPages={numberOfPages}
47 |           />
48 |         )}
49 |       </div>
50 |     </PageSpace>
51 |   );
52 | }
53 | 
54 | export default AuthorList;
```
## `web/src/templates/blog-list.js`
```
 1 | import { graphql } from 'gatsby';
 2 | import React from 'react';
 3 | import PageHeader from '../components/PageHeader';
 4 | import SEO from '../components/seo';
 5 | import PageSpace from '../components/PageSpace';
 6 | import BlogGrid from '../components/blog/BlogGrid';
 7 | import Pagination from '../components/Pagination';
 8 | 
 9 | export const BlogsQuery = graphql`
10 |   query blogListQuery($limit: Int!, $offset: Int!) {
11 |     allSanityBlog(
12 |       sort: { fields: publishedAt, order: DESC }
13 |       limit: $limit
14 |       skip: $offset
15 |     ) {
16 |       nodes {
17 |         id
18 |         title
19 |         publishedAt
20 |         slug {
21 |           current
22 |         }
23 |         categories {
24 |           title
25 |           slug {
26 |             current
27 |           }
28 |         }
29 |         coverImage {
30 |           alt
31 |           asset {
32 |             gatsbyImageData
33 |           }
34 |         }
35 |       }
36 |     }
37 |   }
38 | `;
39 | 
40 | function Blogs({ data, pageContext }) {
41 |   const { currentPage, numberOfPages } = pageContext;
42 |   const blogs = data.allSanityBlog.nodes;
43 | 
44 |   return (
45 |     <>
46 |       <SEO title="Posts" />
47 |       <PageSpace top={80} bottom={100}>
48 |         <div className="container">
49 |           <PageHeader
50 |             title="All Posts"
51 |             description="A timeline of our dedication to full client satisfaction"
52 |           />
53 |           <BlogGrid blogs={blogs} />
54 |           {numberOfPages > 1 && (
55 |             <Pagination
56 |               currentPage={currentPage}
57 |               numberOfPages={numberOfPages}
58 |               baseURL="/spotlight"
59 |             />
60 |           )}
61 |         </div>
62 |       </PageSpace>
63 |     </>
64 |   );
65 | }
66 | 
67 | export default Blogs;
```
## `web/src/templates/category-list.js`
```
 1 | import React from 'react';
 2 | import { graphql } from 'gatsby';
 3 | import PageSpace from '../components/PageSpace';
 4 | import SEO from '../components/seo';
 5 | import PageHeader from '../components/PageHeader';
 6 | import CategoryGrid from '../components/category/CategoryGrid';
 7 | import Pagination from '../components/Pagination';
 8 | 
 9 | export const CategoryListQuery = graphql`
10 |   query categoriesQuery($limit: Int!, $offset: Int!) {
11 |     allSanityCategory(
12 |       sort: { fields: _createdAt, order: DESC }
13 |       limit: $limit
14 |       skip: $offset
15 |     ) {
16 |       nodes {
17 |         id
18 |         title
19 |         slug {
20 |           current
21 |         }
22 |         _rawDescription
23 |       }
24 |     }
25 |   }
26 | `;
27 | 
28 | function Categories({ data, pageContext }) {
29 |   const { currentPage, numberOfPages } = pageContext;
30 |   const categories = data.allSanityCategory.nodes;
31 | 
32 |   return (
33 |     <>
34 |       <SEO title="Categories" />
35 |       <PageSpace top={80} bottom={100}>
36 |         <div className="container">
37 |           <PageHeader
38 |             title="All Categories"
39 |             description="Our overarching intervention departments"
40 |           />
41 |           <CategoryGrid categories={categories} />
42 |           {numberOfPages > 1 && (
43 |             <Pagination
44 |               currentPage={currentPage}
45 |               numberOfPages={numberOfPages}
46 |               baseURL="/categories"
47 |             />
48 |           )}
49 |         </div>
50 |       </PageSpace>
51 |     </>
52 |   );
53 | }
54 | 
55 | export default Categories;
```
## `web/src/templates/publication-list.js`
```
 1 | import { graphql } from 'gatsby';
 2 | import React from 'react';
 3 | import PageHeader from '../components/PageHeader';
 4 | import SEO from '../components/seo';
 5 | import PageSpace from '../components/PageSpace';
 6 | import BlogGrid from '../components/blog/BlogGrid';
 7 | import Pagination from '../components/Pagination';
 8 | 
 9 | export const query = graphql`
10 |   query publicationListQuery($limit: Int!, $offset: Int!) {
11 |     allSanityPublication(sort: { fields: _createdAt, order: DESC }, limit: $limit, skip: $offset) {
12 |       nodes {
13 |         id
14 |         title
15 |         _createdAt
16 |         slug { current }
17 |         coverImage { alt, asset { gatsbyImageData } }
18 |       }
19 |     }
20 |   }
21 | `;
22 | 
23 | function Publications({ data, pageContext }) {
24 |   const { currentPage, numberOfPages } = pageContext;
25 |   const publications = data.allSanityPublication.nodes.map(pub => ({
26 |     ...pub,
27 |     publishedAt: pub._createdAt,
28 |     categories: []
29 |   }));
30 | 
31 |   return (
32 |     <PageSpace top={80} bottom={100}>
33 |       <SEO title="Publications & Books" />
34 |       <div className="container">
35 |         <PageHeader title="Publications & Books" description="Explore Sisizathu Hub's research and literature." />
36 |         <BlogGrid blogs={publications} prefix="publications" />
37 |         {numberOfPages > 1 && (
38 |           <Pagination currentPage={currentPage} numberOfPages={numberOfPages} baseURL="/publications" />
39 |         )}
40 |       </div>
41 |     </PageSpace>
42 |   );
43 | }
44 | export default Publications;
```
## `web/src/templates/single-activity.js`
```
 1 | import { graphql } from "gatsby";
 2 | import { GatsbyImage } from "gatsby-plugin-image";
 3 | import React from "react";
 4 | import MyPortableText from "../components/MyPortableText";
 5 | import PageSpace from "../components/PageSpace";
 6 | import SEO from "../components/seo";
 7 | import { SingleCategoryStyles } from "../styles/category/SingleCategoryStyles";
 8 | import { Title } from "../components/typography/Title"; // Import Title
 9 | 
10 | export const query = graphql`
11 |   query SingleActivity($id: String!) {
12 |     sanityActivity(id: { eq: $id }) {
13 |       title
14 |       _rawDescription
15 |       _rawBody 
16 |       coverImage {
17 |         asset {
18 |           gatsbyImageData
19 |         }
20 |         alt
21 |       }
22 |     }
23 |   }
24 | `;
25 | 
26 | function SingleActivity({ data }) {
27 |   const activity = data.sanityActivity;
28 | 
29 |   return (
30 |     <PageSpace top={80} bottom={100}>
31 |       <SingleCategoryStyles>
32 |         <div className="container">
33 |           <SEO title={`Sisizathu Hub - ${activity.title}`} /> 
34 |           
35 |           {/* MODERN FLEXBOX HEADER */}
36 |           <div className="custom-page-header">
37 |             <div className="header-content">
38 |               <Title style={{marginBottom: "2rem"}}>{activity.title}</Title>
39 |               <MyPortableText value={activity._rawDescription} />
40 |             </div>
41 |             
42 |             {activity?.coverImage?.asset?.gatsbyImageData && (
43 |               <div className="header-image-container">
44 |                 <GatsbyImage
45 |                   image={activity.coverImage.asset.gatsbyImageData}
46 |                   alt={activity.coverImage.alt || activity.title}
47 |                   className="modern-pulse-image"
48 |                 />
49 |               </div>
50 |             )}
51 |           </div>
52 | 
53 |           <hr style={{ margin: '4rem 0', opacity: '0.1' }} />
54 |           <div className="body-content">
55 |              <MyPortableText value={activity._rawBody} />
56 |           </div>
57 |         </div>
58 |       </SingleCategoryStyles>
59 |     </PageSpace>
60 |   );
61 | }
62 | 
63 | export default SingleActivity;
```
## `web/src/templates/single-author.js`
```
 1 | import { graphql } from "gatsby";
 2 | import { GatsbyImage } from "gatsby-plugin-image";
 3 | import React from "react";
 4 | import BlogGrid from "../components/blog/BlogGrid";
 5 | import MyPortableText from "../components/MyPortableText";
 6 | import PageSpace from "../components/PageSpace";
 7 | import SEO from "../components/seo";
 8 | import { Title } from "../components/typography/Title";
 9 | import { SingleAuthorStyles } from "../styles/author/SingleAuthorStyles";
10 | 
11 | export const authorQuery = graphql`
12 |   query SingleAuthorQuery($id: String!) {
13 |     sanityAuthor(id: { eq: $id }) {
14 |       name
15 |       _rawBio
16 |       profileImage {
17 |         asset {
18 |           gatsbyImageData
19 |         }
20 |         alt
21 |       }
22 |     }
23 |     allSanityBlog(filter: { author: { id: { eq: $id } } }) {
24 |       nodes {
25 |         id
26 |         title
27 |         publishedAt
28 |         slug {
29 |           current
30 |         }
31 |         categories {
32 |           title
33 |           slug {
34 |             current
35 |           }
36 |         }
37 |         coverImage {
38 |           alt
39 |           asset {
40 |             gatsbyImageData
41 |           }
42 |         }
43 |       }
44 |     }
45 |   }
46 | `;
47 | 
48 | function SingleAuthor({ data }) {
49 |   const author = data.sanityAuthor;
50 |   const blogs = data.allSanityBlog.nodes;
51 |   return (
52 |     <PageSpace top={80} bottom={100}>
53 |       <SEO title={author.name} />
54 |       <div className="container">
55 |         <SingleAuthorStyles>
56 |           <div className="author-header">
57 |             {author?.profileImage?.asset?.gatsbyImageData && (
58 |               <GatsbyImage
59 |                 image={author.profileImage.asset.gatsbyImageData}
60 |                 alt={author.profileImage.alt || author.name}
61 |                 className="profileImage"
62 |               />
63 |             )}
64 |             <Title className="name">{author.name}</Title>
65 |             <div className="bio">
66 |               <MyPortableText value={author._rawBio} />
67 |             </div>
68 |           </div>
69 |           <hr className="hr" />
70 |           <BlogGrid blogs={blogs} />
71 |         </SingleAuthorStyles>
72 |       </div>
73 |     </PageSpace>
74 |   );
75 | }
76 | 
77 | export default SingleAuthor;
```
## `web/src/templates/single-blog.js`
```
 1 | import { graphql, Link } from "gatsby";
 2 | import { GatsbyImage } from "gatsby-plugin-image";
 3 | import React from "react";
 4 | import { format } from "date-fns";
 5 | import { BiCategory } from "react-icons/bi";
 6 | import { FiCalendar, FiUser } from "react-icons/fi";
 7 | import PageSpace from "../components/PageSpace";
 8 | import ParagraphText from "../components/typography/ParagraphText";
 9 | import { Title } from "../components/typography/Title";
10 | import { SingleBlogStyles } from "../styles/blog/SingleBlogStyles";
11 | import MyPortableText from "../components/MyPortableText";
12 | import SEO from "../components/seo";
13 | 
14 | /// id coming from context defined in gatsby-node
15 | export const postQuery = graphql`
16 |   query SingleBlogQuery($id: String!) {
17 |     sanityBlog(id: { eq: $id }) {
18 |       title
19 |       publishedAt
20 |       _rawBody
21 |       coverImage {
22 |         asset {
23 |           gatsbyImageData
24 |         }
25 |         alt
26 |       }
27 |       categories {
28 |         title
29 |         slug {
30 |           current
31 |         }
32 |       }
33 |       author {
34 |         name
35 |         slug {
36 |           current
37 |         }
38 |       }
39 |     }
40 |   }
41 | `;
42 | 
43 | /// data is the result of the query
44 | function SingleBlog({ data }) {
45 |   const blog = data.sanityBlog;
46 |   return (
47 |     <SingleBlogStyles>
48 |       <SEO title={`Sisizathu Hub-${blog.title}`} />
49 |       <PageSpace top={80} bottom={100}>
50 |         <div className="container">
51 |           <div className="blog-header">
52 |             {/* Change {blog.coverImage && ...} to this: */}
53 |             {blog?.coverImage?.asset?.gatsbyImageData && (
54 |               <GatsbyImage
55 |                 image={blog.coverImage.asset.gatsbyImageData}
56 |                 alt={blog.coverImage.alt || blog.title}
57 |                 className="blog-cover-image"
58 |               />
59 |             )}
60 |             <Title className="title">{blog.title}</Title>
61 |             <ParagraphText className="publishedAt">
62 |               <FiCalendar />
63 |               {format(new Date(blog.publishedAt), "p, MMMM dd, yyyy")}
64 |             </ParagraphText>
65 |             <ParagraphText className="categoriesText">
66 |               <BiCategory />
67 |               <span>
68 |                 {blog.categories.map((item, index) => (
69 |                   <span key={item.slug.current}>
70 |                     <Link to={`/categories/${item.slug.current}`}>
71 |                       {item.title}
72 |                     </Link>
73 |                     {index < blog.categories.length - 1 ? ", " : ""}
74 |                   </span>
75 |                 ))}
76 |               </span>
77 |             </ParagraphText>
78 |             <ParagraphText className="author">
79 |               <FiUser />
80 |               <Link to={`/team/${blog.author.slug.current}`}>
81 |                 {blog.author.name}
82 |               </Link>
83 |             </ParagraphText>
84 |           </div>
85 |           <hr className="hr" />
86 |           <div className="body">
87 |             <MyPortableText value={blog._rawBody} />
88 |           </div>
89 |         </div>
90 |       </PageSpace>
91 |     </SingleBlogStyles>
92 |   );
93 | }
94 | 
95 | export default SingleBlog;
```
## `web/src/templates/single-category.js`
```
  1 | import { graphql } from "gatsby";
  2 | import { GatsbyImage } from "gatsby-plugin-image";
  3 | import React from "react";
  4 | import BlogGrid from "../components/blog/BlogGrid";
  5 | import MyPortableText from "../components/MyPortableText";
  6 | import PageSpace from "../components/PageSpace";
  7 | import SEO from "../components/seo";
  8 | import { SingleCategoryStyles } from "../styles/category/SingleCategoryStyles";
  9 | import { SectionTitle } from "../components/typography/Title";
 10 | import SectionDivider from "../components/SectionDivider"; // <-- Imported Divider
 11 | 
 12 | export const query = graphql`
 13 |   query SingleCategory($id: String!) {
 14 |     sanityCategory(id: { eq: $id }) {
 15 |       title
 16 |       _rawDescription
 17 |       coverImage {
 18 |         asset {
 19 |           gatsbyImageData
 20 |         }
 21 |         alt
 22 |       }
 23 |     }
 24 |     allSanityBlog(filter: { categories: { elemMatch: { id: { eq: $id } } } }) {
 25 |       nodes {
 26 |         id
 27 |         title
 28 |         publishedAt
 29 |         slug {
 30 |           current
 31 |         }
 32 |         categories {
 33 |           title
 34 |           slug {
 35 |             current
 36 |           }
 37 |         }
 38 |         coverImage {
 39 |           alt
 40 |           asset {
 41 |             gatsbyImageData
 42 |           }
 43 |         }
 44 |       }
 45 |     }
 46 |   }
 47 | `;
 48 | 
 49 | function SingleCategory({ data }) {
 50 |   const category = data.sanityCategory;
 51 |   const blogs = data.allSanityBlog.nodes;
 52 | 
 53 |   return (
 54 |     <PageSpace top={100} bottom={100}>
 55 |       <SingleCategoryStyles>
 56 |         <div className="container">
 57 |           <SEO title={`Sisizathu Hub - ${category.title}`} />
 58 |           
 59 |           {/* INNOVATIVE CATEGORY HERO SECTION */}
 60 |           <div className="category-hero">
 61 |             <div className="category-hero__content">
 62 |               <h1 className="category-title">{category.title}</h1>
 63 |               <div className="category-description">
 64 |                 <MyPortableText value={category._rawDescription} />
 65 |               </div>
 66 |             </div>
 67 |             
 68 |             {category?.coverImage?.asset?.gatsbyImageData && (
 69 |               <div className="category-hero__image-wrapper">
 70 |                 <GatsbyImage
 71 |                   image={category.coverImage.asset.gatsbyImageData}
 72 |                   alt={category.coverImage.alt || category.title}
 73 |                   className="category-cover-image"
 74 |                 />
 75 |               </div>
 76 |             )}
 77 |           </div>
 78 | 
 79 |           {/* ELEGANT SECTION DIVIDER */}
 80 |           <SectionDivider />
 81 | 
 82 |           {/* RELATED POSTS GRID */}
 83 |           <div className="category-posts-section">
 84 |             <SectionTitle className="posts-section-title">
 85 |               Intelligence & Assets in this Category
 86 |             </SectionTitle>
 87 |             
 88 |             {blogs.length > 0 ? (
 89 |               <BlogGrid blogs={blogs} />
 90 |             ) : (
 91 |               <p className="no-posts-msg">
 92 |                 We are currently compiling intelligence for this specific category. Check back soon.
 93 |               </p>
 94 |             )}
 95 |           </div>
 96 | 
 97 |         </div>
 98 |       </SingleCategoryStyles>
 99 |     </PageSpace>
100 |   );
101 | }
102 | 
103 | export default SingleCategory;
```
## `web/src/templates/single-publication.js`
```
 1 | import { graphql } from "gatsby";
 2 | import { GatsbyImage } from "gatsby-plugin-image";
 3 | import React from "react";
 4 | import MyPortableText from "../components/MyPortableText";
 5 | import PageHeader from "../components/PageHeader";
 6 | import PageSpace from "../components/PageSpace";
 7 | import SEO from "../components/seo";
 8 | import { SingleCategoryStyles } from "../styles/category/SingleCategoryStyles";
 9 | import Button from "../components/buttons/Button"; 
10 | 
11 | export const query = graphql`
12 |   query SinglePublication($id: String!) {
13 |     sanityPublication(id: { eq: $id }) {
14 |       title
15 |       _rawDescription
16 |       targetAudience
17 |       coverImage {
18 |         asset { gatsbyImageData }
19 |         alt
20 |       }
21 |       documentUpload {
22 |         asset {
23 |           url
24 |           originalFilename
25 |         }
26 |       }
27 |     }
28 |   }
29 | `;
30 | 
31 | function SinglePublication({ data }) {
32 |   const publication = data.sanityPublication;
33 | 
34 |   return (
35 |     <PageSpace top={80} bottom={100}>
36 |       <SingleCategoryStyles>
37 |         <div className="container">
38 |           <SEO title={`Sisizathu Hub - ${publication.title}`} />
39 |           <PageHeader title={publication.title} className="pageHeader">
40 |             {publication.targetAudience && (
41 |               <p
42 |                 style={{
43 |                   color: "var(--primary)",
44 |                   marginBottom: "1.5rem",
45 |                   fontSize: "1.6rem",
46 |                 }}
47 |               >
48 |                 <strong>Target Audience:</strong> {publication.targetAudience}
49 |               </p>
50 |             )}
51 | 
52 |             <MyPortableText value={publication._rawDescription} />
53 | 
54 |             {/*DOWNLOAD BUTTON */}
55 |             {publication.documentUpload && (
56 |               <div style={{ marginTop: "2rem" }}>
57 |                 <Button
58 |                   tag="a"
59 |                   href={publication.documentUpload.asset.url}
60 |                   target="_blank"
61 |                   rel="noopener noreferrer"
62 |                 >
63 |                   Download / View Document
64 |                 </Button>
65 |               </div>
66 |             )}
67 | 
68 |             {publication?.coverImage?.asset?.gatsbyImageData && (
69 |               <GatsbyImage
70 |                 image={publication.coverImage.asset.gatsbyImageData}
71 |                 alt={publication.coverImage.alt || publication.title}
72 |                 className="coverImage"
73 |               />
74 |             )}
75 |           </PageHeader>
76 |         </div>
77 |       </SingleCategoryStyles>
78 |     </PageSpace>
79 |   );
80 | }
81 | 
82 | export default SinglePublication;
```
## `web/src/utils/getSanityImageData.js`
```
 1 | import { getImageData } from 'gatsby-plugin-image';
 2 | 
 3 | /// extracting an optimized URL from the default cdn url connected to our sanity db on the backend. Letters are parameters
 4 | function urlBuilder({ baseUrl, width, height, format, options }) {
 5 |   return `${baseUrl}?w=${width}&h=${height}&fmt=${format}&q=${options.quality}`;
 6 | }
 7 | 
 8 | export function getSanityImageData({ image, ...props }) {
 9 |   return getImageData({
10 |     baseUrl: image.url,
11 |     sourceWidth: image.width,
12 |     sourceHeight: image.height,
13 |     urlBuilder,
14 |     pluginName: 'gatsby-source-example',
15 |     formats: ['auto'],
16 |     options: {
17 |       quality: 50,
18 |     },
19 |     ...props,
20 |   });
21 | }
```
