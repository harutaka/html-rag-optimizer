# HTML RAG Optimizer

A powerful HTML optimization tool designed specifically for RAG (Retrieval-Augmented Generation) systems. This library removes unnecessary HTML elements, attributes, and formatting to create clean, search-optimized content while preserving semantic structure.

## Features

- **🚀 Fast Processing**: Optimizes large HTML files (1MB+) in seconds
- **🎯 RAG-Focused**: Designed specifically for information retrieval systems
- **⚙️ Highly Configurable**: Extensive options for customizing optimization behavior
- **📝 TypeScript Support**: Full TypeScript support with detailed type definitions
- **🛠️ CLI & API**: Both command-line interface and programmatic API
- **🔄 Batch Processing**: Supports single files and entire directories
- **📊 Performance Optimized**: Efficient memory usage and concurrent processing

## Installation

```bash
npm install @harutakax/html-rag-optimizer
```

## Quick Start

### Programmatic API

```typescript
import { optimizeHtml } from "@harutakax/html-rag-optimizer";

const html = `
<div class="container">
  <h1 id="title">Welcome</h1>
  <p>This is a <strong>sample</strong> paragraph.</p>
  <script>console.log('remove me');</script>
  <style>.container { margin: 0; }</style>
</div>
`;

// Basic optimization
const optimized = optimizeHtml(html);
console.log(optimized);
// Output: <div><h1>Welcome</h1><p>This is a<strong>sample</strong>paragraph.</p></div>
```

### CLI Usage

```bash
# Optimize a single file
npx @harutakax/html-rag-optimizer input.html -o output.html
```

```bash
npm install -g @harutakax/html-rag-optimizer

# Use only html-rag-optimizer if installed globally
## Optimize an entire directory
html-rag-optimizer --input-dir ./docs --output-dir ./optimized

## With custom options
html-rag-optimizer input.html -o output.html --keep-attributes --exclude-tags script,style
```

## Configuration Options

| Option               | Type       | Default | Description                       |
| -------------------- | ---------- | ------- | --------------------------------- |
| `keepAttributes`     | `boolean`  | `false` | Preserve HTML attributes          |
| `removeEmpty`        | `boolean`  | `true`  | Remove empty elements             |
| `preserveWhitespace` | `boolean`  | `false` | Preserve whitespace formatting    |
| `excludeTags`        | `string[]` | `[]`    | Tags to exclude from removal      |
| `removeComments`     | `boolean`  | `true`  | Remove HTML comments              |
| `minifyText`         | `boolean`  | `true`  | Normalize and minify text content |

## Advanced Usage

### Custom Configuration

```typescript
import { optimizeHtml } from "@harutakax/html-rag-optimizer";

const options = {
  keepAttributes: false,
  removeEmpty: true,
  preserveWhitespace: false,
  excludeTags: ["code", "pre"], // Don't remove code blocks
  removeComments: true,
  minifyText: true,
};

const optimized = optimizeHtml(html, options);
```

### File Processing

```typescript
import { optimizeHtmlFile, optimizeHtmlDir } from "@harutakax/html-rag-optimizer";

// Process single file
await optimizeHtmlFile("input.html", "output.html", options);

// Process entire directory
await optimizeHtmlDir("./docs", "./optimized", options);
```

### Batch Processing with Custom Logic

```typescript
import { optimizeHtml } from "@harutakax/html-rag-optimizer";
import { promises as fs } from "fs";

async function processBatch(files: string[]) {
  const results = await Promise.all(
    files.map(async (file) => {
      const html = await fs.readFile(file, "utf-8");
      return optimizeHtml(html, {
        removeComments: true,
      });
    }),
  );
  return results;
}
```

## CLI Reference

### Basic Commands

It is assumed that it is installed globally.

```bash
# Help
html-rag-optimizer --help

# Version
html-rag-optimizer --version

# Single file
html-rag-optimizer input.html -o output.html

# Directory processing
html-rag-optimizer --input-dir ./src --output-dir ./dist
```

### CLI Options

```bash
-o, --output <path>           Output file or directory
--input-dir <path>           Input directory
--output-dir <path>          Output directory
--keep-attributes            Keep HTML attributes
--exclude-tags <tags>        Exclude tags (comma-separated)
--preserve-whitespace        Preserve whitespace
--config <path>              Configuration file path
-h, --help                   Show help
-v, --version                Show version
```

### Configuration File

Create a `html-rag-optimizer.json` file:

```json
{
  "keepAttributes": false,
  "removeEmpty": true,
  "excludeTags": ["code", "pre"],
  "removeComments": true,
  "minifyText": true
}
```

Use with: `html-rag-optimizer --config html-rag-optimizer.json input.html -o output.html`

## What Gets Optimized

### Removed by Default

- `<script>` tags and content
- `<style>` tags and content
- `<meta>` tags
- HTML comments (`<!-- -->`)
- All HTML attributes (class, id, style, etc.)
- Empty elements (`<div></div>`, `<p>   </p>`)
- Excess whitespace and formatting

### Preserved

- Semantic HTML structure
- Text content
- Essential tags (headings, paragraphs, lists, etc.)
- HTML entities (`&amp;`, `&lt;`, etc.)

### Before Optimization

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Sample Page</title>
    <style>
      body {
        font-family: Arial;
      }
    </style>
  </head>
  <body>
    <div class="container" id="main">
      <h1 class="title">Welcome to Our Site</h1>
      <!-- Navigation goes here -->
      <p class="intro">This is a sample paragraph.</p>
      <div></div>
      <script>
        console.log("hello");
      </script>
    </div>
  </body>
</html>
```

### After Optimization

```html
<html>
  <head>
    <title>Sample Page</title>
  </head>
  <body>
    <div>
      <h1>Welcome to Our Site</h1>
      <p>This is a sample paragraph.</p>
    </div>
  </body>
</html>
```

## Performance

- **Large Files**: Processes 1MB+ HTML files in under 5 seconds
- **Memory Efficient**: Memory usage stays under 3x input file size
- **Concurrent Processing**: Supports parallel processing of multiple files
- **Scalable**: Performance scales linearly with input size

## Use Cases

### RAG Systems

Perfect for preparing HTML content for vector databases and search systems:

```typescript
// Optimize content before indexing
const webContent = await fetchWebPage(url);
const optimizedForRAG = optimizeHtml(webContent, {
  removeComments: true,
  minifyText: true,
});
// Index optimizedForRAG in your vector database
```

### Documentation Processing

Clean up documentation before feeding to LLMs:

```typescript
const docs = await fs.readFile("documentation.html", "utf-8");
const cleanDocs = optimizeHtml(docs, {
  excludeTags: ["code", "pre"], // Keep code examples
});
```

### Web Scraping Cleanup

Clean scraped content for analysis:

```typescript
const scrapedHTML = await scrapeWebsite(url);
const cleanContent = optimizeHtml(scrapedHTML, {
  removeComments: true,
  minifyText: true,
});
```

## Requirements

- Node.js 22.12 or higher
- For development: Node.js ^22.18.0 || ^24.11.0 || >=26.0.0 (Vite+ requirement)

## Development

```bash
# Clone the repository
git clone https://github.com/your-org/html-rag-optimizer.git
cd html-rag-optimizer

# Install dependencies
bun install

# Build (required before running the CLI tests)
bun run build

# Run tests
bun run test

# Run examples
bun examples/basic-usage.ts

# Publish (run CI explicitly before publishing)
bun run ci && bun publish
```

Use `bun run test` / `bun run build`; `bun test` and `bun build` run Bun's built-in tools instead of the package scripts.
