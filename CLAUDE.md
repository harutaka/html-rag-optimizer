# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

### Development Commands

- `bun run test` - Run all tests once with Vitest via Vite+ (`vp test`; CLI tests require `bun run build` first)
- `bun run test:watch` - Run tests in watch mode for development
- `bun run test:coverage` - Run tests with coverage report
- `bun run build` - Build the library with `vp pack` (tsdown; dual ESM/CommonJS output)
- `bun run dev` - Build in watch mode for development
- `bun run lint` - Lint with Oxlint (`vp lint`)
- `bun run lint:fix` - Auto-fix lint issues
- `bun run format` - Format with Oxfmt (`vp fmt`)
- `bun run check` - Format check, lint, and type-check together (`vp check`)
- `bun run check:fix` - Format and apply lint auto-fixes
- `bun run ci` - Complete CI pipeline (check, build, test)
- `bun run ci && bun publish` - Publish. Run CI explicitly; `prepublishOnly` is skipped when `ignore-scripts=true` is set in `.npmrc`

Bun is the package manager. Always use `bun run <script>`: `bun test` and `bun build` invoke Bun's built-in test runner and bundler instead of the package scripts.

### Specific Test Commands

- `bun run test optimizer.test.ts` - Run optimizer unit tests
- `bun run test cli.test.ts` - Run CLI integration tests
- `bun run test integration.test.ts performance.test.ts` - Run integration and performance tests

### CLI Usage Examples

- `npx @harutakax/html-rag-optimizer input.html -o output.html` - Basic file optimization
- `@harutakax/html-rag-optimizer --input-dir ./docs --output-dir ./optimized` - Directory processing

## High-Level Architecture

### Core Architecture

This is an HTML optimization tool specifically designed for RAG (Retrieval-Augmented Generation) systems. The architecture uses a streamlined regex-based optimization approach for optimal performance.

### Key Components

#### `/src/optimizer.ts` - Core Engine

The main optimization logic using a single regex-based approach:

- High-performance regex optimization for all HTML processing
- Handles iterative empty element removal to catch nested empty tags
- Supports excludeTags for selective tag preservation

#### `/src/types.ts` - Configuration Interface

Defines `OptimizeOptions` interface with these key options:

- `excludeTags[]` - Blacklist specific tags (others preserved)
- `keepAttributes` - Preserve HTML attributes
- `removeEmpty` - Remove empty elements
- `minifyText` - Normalize whitespace

#### `/src/cli.ts` - Command Line Interface

Commander.js-based CLI with support for:

- Single file and directory processing
- Configuration file loading (JSON format)
- All optimization options as CLI flags

#### `/src/utils/file-handler.ts` - File Operations

Handles file system operations:

- `optimizeHtmlFile()` - Single file processing
- `optimizeHtmlDir()` - Recursive directory processing with concurrency

### Test Architecture

Follows TDD methodology with comprehensive test coverage:

- **Unit tests** (80%): `/test/optimizer.test.ts`, `/test/file-handler.test.ts`
- **Integration tests** (15%): `/test/integration.test.ts`, `/test/cli.test.ts`
- **Performance tests** (5%): `/test/performance.test.ts`
- **Test helpers**: `/test/helpers/` with reusable utilities

### Build System

- **Vite+** (`vite-plus`) as the unified toolchain; all tool config lives in `vite.config.ts`
- **tsdown** (`vp pack`) for dual ESM/CommonJS builds with sourcemaps; `fixedExtension: false` keeps `.js` outputs for the package exports and bin
- **Oxlint** / **Oxfmt** (`vp lint` / `vp fmt` / `vp check`) for linting and formatting with recommended defaults
- **Vitest** (`vp test`) for testing; import test APIs from `vite-plus/test`
- Dual package exports supporting both import/require patterns
- Requires Node.js 22.12+; the Vite+ development toolchain requires Node.js ^22.18.0 || ^24.11.0 || >=26.0.0

### Critical Implementation Notes

- Empty element removal is iterative to handle nested scenarios
- Performance is optimized with streamlined regex-only approach (no HTML parser needed)
- CLI uses actual command execution tests rather than mocked tests
- ExcludeTags option preserves both tags and their attributes

### Development Workflow

This project was built using strict TDD methodology. When making changes:

1. Write failing tests first (Red phase)
2. Implement minimal code to pass (Green phase)
3. Refactor while maintaining tests (Refactor phase)
4. Always run the full CI pipeline before commits
