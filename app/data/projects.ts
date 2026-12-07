import type { Project } from '../types/content'

export const projects: Project[] = [
  {
    slug: 'ai-book-chat',
    featured: true,
    order: 1,
    category: 'rag',
    tags: ['rag', 'python', 'fastapi', 'pgvector', 'celery', 'ollama', 'react'],
    stack: ['Python', 'FastAPI', 'PostgreSQL + pgvector', 'Celery + Redis', 'Ollama', 'Groq', 'React 19', 'TypeScript'],
    links: { code: 'https://github.com/makuchpatryk/ai-book-chat' },
    detail: true,
    media: {
      video: 'videos/ai-book-chat.mp4',
      poster: 'images/ai-book-chat/poster.webp',
      captions: 'videos/ai-book-chat.en.vtt',
      cover: 'images/ai-book-chat/cover.webp',
      gallery: [
        'images/ai-book-chat/chat.webp',
        'images/ai-book-chat/citations.webp',
        'images/ai-book-chat/library.webp',
        'images/ai-book-chat/document.webp'
      ]
    },
    meta: { year: 2026, type: 'personal' },
    pipeline: {
      ingest: ['documents', 'parsing', 'chunking', 'embeddings', 'pgvector'],
      query: ['question', 'rewrite', 'retrieval', 'rerank', 'llm', 'ui'],
      highlight: ['pgvector', 'rerank']
    }
  },
  {
    slug: 'blind-clue',
    featured: false,
    order: 3,
    category: 'full-stack',
    tags: ['typescript', 'vue', 'fastify', 'websockets', 'sqlite', 'multiplayer', 'game'],
    stack: ['TypeScript', 'Vue 3', 'Pinia', 'Fastify', 'Socket.io', 'SQLite'],
    // blind-clue.xyz fails its TLS handshake (checked 2026-10-02), so no demo link until it is fixed
    links: { code: 'https://github.com/makuchpatryk/BlindClue' },
    detail: true,
    media: {
      video: 'videos/blind-clue.mp4',
      poster: 'images/blind-clue/poster.webp',
      cover: 'images/blind-clue/cover.webp',
      gallery: [
        'images/blind-clue/lobby.webp',
        'images/blind-clue/clues.webp',
        'images/blind-clue/voting.webp',
        'images/blind-clue/result.webp'
      ]
    },
    meta: { year: 2026, type: 'personal' }
  },
  {
    slug: 'perplex-image',
    featured: false,
    order: 4,
    category: 'full-stack',
    tags: ['typescript', 'nuxt', 'supabase', 'pinia', 'playwright', 'game', 'puzzle'],
    stack: ['Nuxt 3', 'TypeScript', 'Pinia', 'Tailwind', 'Supabase', 'Vitest', 'Playwright'],
    links: { demo: 'https://perplex-image.vercel.app', code: 'https://github.com/CodingCru/perplex-image' },
    detail: true,
    media: {
      video: 'videos/perplex-image.mp4',
      poster: 'images/perplex-image/poster.webp',
      cover: 'images/perplex-image/cover.webp',
      gallery: [
        'images/perplex-image/play.webp',
        'images/perplex-image/picker.webp',
        'images/perplex-image/grid.webp',
        'images/perplex-image/preview.webp',
        'images/perplex-image/pause.webp'
      ]
    },
    meta: { year: 2024, type: 'personal' }
  },
  {
    slug: 'sudoku',
    featured: false,
    order: 9,
    category: 'full-stack',
    tags: ['typescript', 'nextjs', 'react', 'game', 'puzzle'],
    stack: ['Next.js', 'React', 'TypeScript'],
    links: { demo: 'https://makuchpatryk.github.io/sudoku/', code: 'https://github.com/makuchpatryk/sudoku' },
    detail: true,
    media: {
      cover: 'images/sudoku/cover.webp',
      gallery: [
        'images/sudoku/start.webp',
        'images/sudoku/board.webp',
        'images/sudoku/levels.webp',
        'images/sudoku/hard.webp',
        'images/sudoku/pencil.webp'
      ]
    },
    meta: { year: 2024, type: 'personal' }
  },
  {
    slug: 'screencaster',
    featured: true,
    order: 10,
    category: 'ai-workflow',
    tags: ['ai-workflow', 'go', 'mcp', 'playwright', 'ffmpeg', 'docker', 'cli'],
    stack: ['Go', 'Playwright', 'Piper TTS', 'ffmpeg', 'SQLite', 'MCP', 'Docker'],
    links: { code: 'https://github.com/makuchpatryk/screencaster' },
    detail: true,
    media: {
      video: 'videos/screencaster.mp4',
      poster: 'images/screencaster/poster.webp',
      cover: 'images/screencaster/cover.webp',
      gallery: [
        'images/screencaster/script.webp',
        'images/screencaster/render.webp',
        'images/screencaster/progress.webp',
        'images/screencaster/output.webp',
        'images/screencaster/tour.webp'
      ]
    },
    meta: { year: 2026, type: 'personal' }
  },
  {
    slug: 'first-million',
    featured: true,
    order: 2,
    category: 'full-stack',
    tags: ['typescript', 'vue', 'websockets', 'multiplayer', 'game'],
    stack: ['TypeScript', 'Vue 3', 'Vite', 'Cloudflare Workers', 'Durable Objects', 'Firebase Auth', 'Zod'],
    links: { demo: 'https://first-milion.pages.dev', code: 'https://github.com/makuchpatryk/first-milion' },
    detail: true,
    media: {
      video: 'videos/first-million.mp4',
      poster: 'images/first-million/poster.webp',
      cover: 'images/first-million/cover.webp',
      gallery: [
        'images/first-million/setup.webp',
        'images/first-million/margin-call.webp',
        'images/first-million/trade-open.webp',
        'images/first-million/trade-history.webp',
        'images/first-million/stake.webp'
      ]
    },
    meta: { year: 2026, type: 'personal' }
  },
  {
    slug: 'robak-remonty',
    featured: false,
    order: 11,
    category: 'full-stack',
    tags: ['typescript', 'nuxt', 'hono', 'cloudflare', 'i18n'],
    stack: ['Nuxt 4', 'Hono', 'Cloudflare Workers', 'D1', 'R2', 'TypeScript'],
    // the repo is private, so no code link
    links: { demo: 'https://remontyrobak.com' },
    detail: true,
    media: {
      video: 'videos/robak-remonty.mp4',
      poster: 'images/robak-remonty/poster.webp',
      captions: 'videos/robak-remonty.en.vtt',
      cover: 'images/robak-remonty/cover.webp',
      gallery: [
        'images/robak-remonty/services.webp',
        'images/robak-remonty/admin.webp',
        'images/robak-remonty/hero.webp',
        'images/robak-remonty/contact.webp',
        'images/robak-remonty/dark.webp'
      ]
    },
    meta: { year: 2026, type: 'commercial' }
  },
  {
    slug: 'ai-flow',
    featured: false,
    order: 12,
    category: 'ai-workflow',
    tags: ['ai-workflow'],
    stack: ['Claude Code plugin', 'Markdown skills'],
    links: { code: 'https://github.com/makuchpatryk/ai-flow' },
    detail: true,
    media: {
      video: 'videos/ai-flow.mp4',
      poster: 'images/ai-flow/poster.webp',
      cover: 'images/ai-flow/cover.webp'
    },
    meta: { year: 2026, type: 'personal' }
  }
]
