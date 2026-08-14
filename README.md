# Visit Movie Gallery: [movie-gallery-kryi.vercel.app](https://movie-gallery-kryi.vercel.app/)

A responsive movie-discovery and blogging application built as a **practice project**. It was created to explore modern React development, API integration, client-side state management, authentication, and a backend-as-a-service workflow.

The app presents a cinematic landing page, lets visitors browse and search shows, save favorites locally, and—after signing in—create and manage blog posts.

## Features

- Animated, responsive cinema-themed landing page
- Browse TV shows with infinite scrolling
- Search for shows through the TVmaze API
- Save and remove favorite shows; favorites persist in `localStorage`
- User registration, sign-in, and protected blog routes
- Create, edit, view, and delete blog posts
- Featured-image uploads for posts
- Rich-text post editor powered by TinyMCE
- Responsive interface styled with Tailwind CSS and custom CSS

## Tech stack

- React 19 and Vite
- React Router
- Redux Toolkit and React Redux
- Tailwind CSS
- Appwrite (authentication, database, and file storage)
- TVmaze API (show data)
- TinyMCE React editor
- Framer Motion and GSAP

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm
- An Appwrite project, if you want to use the blog and authentication features
- A TinyMCE API key, if you want to use the rich-text editor

### Installation

```bash
git clone <your-repository-url>
cd MovieWeb/MovieGallery
npm install
```

Create a `.env` file in the `MovieGallery` directory:

```env
VITE_APPWRITE_URL=https://<your-appwrite-endpoint>/v1
VITE_APPWRITE_PROJECT_ID=<your-project-id>
VITE_APPWRITE_DATABASE_ID=<your-database-id>
VITE_APPWRITE_COLLECTION_ID=<your-table-id>
VITE_APPWRITE_BUCKET_ID=<your-bucket-id>
VITE_TINYMCE_API_KEY=<your-tinymce-api-key>
```

Then start the development server:

```bash
npm run dev
```

The movie gallery uses the public TVmaze API and does not require an API key. The Appwrite and TinyMCE variables are required for the full blog experience.

## Appwrite setup

Configure an Appwrite project with:

- Authentication enabled for email/password accounts
- A database and table/collection for posts
- A storage bucket for featured images

The posts table should support the fields used by the application: `title`, `content`, `featuredImage`, `status`, and `userId`. Configure permissions in Appwrite to suit your intended access model.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates a production build. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint across the project. |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/gallery` | Browse and search shows |
| `/favorites` | Locally saved favorites |
| `/login` | Sign in |
| `/signUp` | Create an account |
| `/blogHome` | Blog home (authenticated) |
| `/allPost` | All active posts (authenticated) |
| `/addPost` | Create a post (authenticated) |

## Screenshot

![Post form](./docs/Postform.png)

## Learning goals

This project is intended for learning and practice. It demonstrates component composition, routing, hooks, global and local state, debounced search, infinite scrolling, protected routes, environment variables, REST API consumption, and integration with Appwrite services.

## Notes

- Do not commit your `.env` file or API keys.
- Movie and show information is supplied by [TVmaze](https://www.tvmaze.com/api).
- This is a personal practice project and is not presented as a production service.
