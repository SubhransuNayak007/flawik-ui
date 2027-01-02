import React from 'react';

const DEFAULT_POSTS = [
  {
    id: '1',
    author: 'Moon Cat',
    handle: '@mooncat',
    time: '2h',
    body: 'Cataloged 14 quiet reading corners along the south bookshelf today. Zero interruptions.',
  },
  {
    id: '2',
    author: 'Mochi',
    handle: '@mochi_tabby',
    time: '5h',
    body: 'Tested the new monochrome cushions. Neutral-100 weave passes the afternoon nap check.',
  },
  {
    id: '3',
    author: 'Archive Bot',
    handle: '@flawik_index',
    time: '1d',
    body: 'Every component in this shelf uses pure neutral greys, SF Pro, and a single blue focus ring.',
  },
];

/**
 * CultTweetGrid — responsive monochrome social note grid with clean author headers.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultTweetGrid({
  posts = DEFAULT_POSTS,
  columns = 3,
  className = '',
}) {
  const colClass =
    columns === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={`grid gap-3 ${colClass} ${className}`}>
      {posts.map((post) => (
        <article
          key={post.id}
          className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xs"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--sunken)] text-[11px] font-semibold text-[var(--text-primary)]">
                  {post.author.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold leading-tight text-[var(--text-primary)]">
                    {post.author}
                  </p>
                  <p className="text-[11px] text-[var(--text-subtle)]">{post.handle}</p>
                </div>
              </div>
              <span className="font-mono text-[10.5px] text-[var(--text-subtle)]">{post.time}</span>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {post.body}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
