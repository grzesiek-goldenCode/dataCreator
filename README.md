This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Simple data generator for SEO dynamic pages for landing page template.

Local Landing Page Content Generator

This is a simple internal tool for generating SEO-friendly landing page content based on cities and services.

The application uses the OpenAI API to generate short, natural-language content in a structured JSON format that can be easily previewed, copied, or saved to a file.

What it does

You provide a list of cities and a list of services

For each city × service combination, the app generates content

Each result contains:

{
"title": "...",
"intro": "...",
"description": "..."
}

The generated data can be:

previewed in the browser as formatted JSON

copied to the clipboard

saved locally as a JSON file

Tech stack

Next.js (TypeScript)

React

OpenAI API

Requirements

Node.js 18+ (recommended)

An OpenAI API key

Environment variables

Create a .env.local file in the root of the project:

OPENAI_API_KEY=your_openai_api_key_here

The app will not work without a valid API key.

Notes

This is a local / internal tool intended for testing and content generation

File saving works in a Node.js runtime (local development)

The architecture separates generation and saving, so generated data is only saved when explicitly requested
