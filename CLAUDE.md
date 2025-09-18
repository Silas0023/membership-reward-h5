# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 application using TypeScript and Tailwind CSS v4, focused on membership rewards functionality. The project is structured as a typical Next.js App Router application with custom UI components.

## Development Commands

- `npm run dev` - Start development server with Turbopack (recommended)
- `npm run build` - Build production application with Turbopack
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

### Tech Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript with strict mode enabled
- **Styling**: Tailwind CSS v4 with PostCSS
- **UI Components**: Custom components built with Radix UI primitives
- **Fonts**: Geist Sans and Geist Mono via next/font

### Project Structure
- `src/app/` - App Router pages and layouts
- `src/components/ui/` - Reusable UI components using shadcn/ui patterns
- `src/lib/` - Utility functions and shared logic
- Path alias `@/*` maps to `./src/*`

### UI Component System
The project uses a shadcn/ui-style component system with:
- Tailwind CSS for styling with CSS variables for theming
- Class Variance Authority (CVA) for component variants
- Radix UI primitives for accessibility
- `cn()` utility function combining clsx and tailwind-merge

### Key Features
- Membership rewards system (main feature)
- Success modal component for user feedback
- Button component with multiple variants (default, destructive, outline, secondary, ghost, link)
- Card components for layout

## Development Notes

- Uses Turbopack for faster builds and development
- TypeScript configuration includes strict mode and incremental compilation
- ESLint configured with Next.js recommended settings
- No test framework currently configured