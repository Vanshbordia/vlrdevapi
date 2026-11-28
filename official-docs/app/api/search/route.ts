import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const revalidate = false;

// Build-time only: `staticGET` writes a single static JSON index to
// `out/api/search`. The default `multilingual` tokenizer works for every
// locale, so translated pages stay searchable without any server at runtime.
export const { staticGET: GET } = createFromSource(source);
