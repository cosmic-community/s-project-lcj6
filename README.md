# Кямран Абумуслимов's Project

A beautiful, modern, and responsive website built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). This application dynamically renders content from your Cosmic bucket, automatically discovering your content types and displaying them in a clean, elegant interface.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- 🚀 Built with Next.js 16 (App Router) and React 19
- 📦 Dynamic content type discovery from your Cosmic bucket
- 🔍 Automatic listing and detail pages for every content type
- ⚡ Server-side rendering for fast performance and great SEO
- 📱 Fully mobile-friendly layout
- 🖼️ Optimized image handling via imgix
- 🌗 Clean typographic system with the Inter font

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a523eab67f2f6a3f8059c53&clone_repository=6a523f3367f2f6a3f8059c5c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: a"

### Code Generation Prompt

> Build a Next.js application for a website called "Кямран Абумуслимов's Project". The content is managed in Cosmic CMS. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: a

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com) - Headless CMS
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd kyamran-project
```

2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (these are provided automatically when you clone via Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

Fetching all content types in the bucket:

```typescript
import { cosmic } from '@/lib/cosmic'

const { object_types } = await cosmic.objectTypes.find()
```

Fetching objects of a given type with connected data:

```typescript
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata', 'thumbnail', 'type'])
  .depth(1)

const objects = response.objects
```

Fetching a single object by slug:

```typescript
const response = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post' })
  .depth(1)

const object = response.object
```

## Cosmic CMS Integration

This application connects to your [Cosmic](https://www.cosmicjs.com/docs) bucket and:

- Discovers all Object Types automatically via the Object Types API
- Renders a listing page for each type
- Renders detail pages for individual objects
- Displays metadata, images, and content dynamically

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project into [Vercel](https://vercel.com)
3. Add your `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` environment variables
4. Deploy

### Netlify

1. Push your code to a Git repository
2. Import the project into [Netlify](https://netlify.com)
3. Add your environment variables
4. Deploy

<!-- README_END -->