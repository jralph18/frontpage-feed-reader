import { describe, expect, it } from 'vitest';

import { normalizeFeed } from './normalize-feed';

describe('normalizeFeed', () => {
    it('normalizes all valid feed items', () => {
        const feed = {
            title: 'Sample Feed',
            description: 'This is a sample feed description.',
            lastBuildDate: '2023-01-01T00:00:00Z',
            items: [
                {
                    title: 'Sample Article 1',
                    link: 'https://example.com/sample-article-1',
                    content: '<p>This is the content of sample article 1.</p>',
                    contentSnippet: 'This is the content of sample article 1.',
                    guid: 'sample-article-1-guid',
                    creator: 'John Doe',
                    isoDate: '2023-01-01T00:00:00Z',
                },
                {
                    title: 'Sample Article 2',
                    link: 'https://example.com/sample-article-2',
                    content: '<p>This is the content of sample article 2.</p>',
                    contentSnippet: 'This is the content of sample article 2.',
                    guid: 'sample-article-2-guid',
                    creator: 'Jane Doe',
                    isoDate: '2023-01-02T00:00:00Z',
                },
            ],
        };
        
