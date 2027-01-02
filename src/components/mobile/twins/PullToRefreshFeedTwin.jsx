import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Heart, MessageCircle } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const TOPICS = ['All', 'Design', 'Motion', 'Tokens'];

const POSTS = [
  { id: 1, topic: 'Design', author: 'Milo', text: 'Tested continuous squircles next to Material 3 expressive corners.', likes: 42 },
  { id: 2, topic: 'Tokens', author: 'Nori', text: 'Exported light and dark DTCG JSON straight into SwiftUI and Compose.', likes: 31 },
  { id: 3, topic: 'Motion', author: 'Clover', text: 'Spring damping around 0.80 feels calm without sluggish settling.', likes: 19 },
];

/**
 * Interactive mobile feed screen template with pull-to-refresh simulation
 * and filter chips. Models `android/nowinandroid`, `bluesky-social/social-app`,
 * and `ant-design/ant-design-mobile`.
 */
export default function PullToRefreshFeedTwin({ platform = 'android', dark = false }) {
  const [topic, setTopic] = useState('All');
  const [refreshing, setRefreshing] = useState(false);
  const [liked, setLiked] = useState({});
  const isIos = platform === 'ios';

  const triggerRefresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 850);
  };

  const visible = POSTS.filter((p) => topic === 'All' || p.topic === topic);

  return (
    <PhoneFrame platform={platform} dark={dark} title="Feed">
      <div className="flex h-full flex-col gap-2.5 px-3.5 pb-4 pt-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1 overflow-x-auto pb-0.5">
            {TOPICS.map((t) => {
              const active = topic === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={`shrink-0 border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                    isIos ? 'rounded-full' : 'rounded-lg'
                  }`}
                  style={{
                    backgroundColor: active ? 'var(--m-accent-fill)' : 'var(--m-surface)',
                    borderColor: active ? 'var(--m-accent-fill)' : 'var(--m-border)',
                    color: active ? '#FFFFFF' : 'var(--m-text)',
                  }}
                >
                  {t}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={triggerRefresh}
            aria-label="Refresh feed"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
          >
            <motion.span
              animate={{ rotate: refreshing ? 360 : 0 }}
              transition={refreshing ? { repeat: Infinity, duration: 0.7, ease: 'linear' } : { duration: 0.2 }}
              className="flex"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
          {visible.map((post) => {
            const isLiked = Boolean(liked[post.id]);
            return (
              <article
                key={post.id}
                className={`border border-[var(--m-border)] bg-[var(--m-surface)] p-3 ${
                  isIos ? 'rounded-2xl' : 'rounded-xl'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold">{post.author}</span>
                  <span className="text-[var(--m-muted)]">{post.topic}</span>
                </div>
                <p className="mt-1 text-[11.5px] leading-snug text-[var(--m-muted)]">{post.text}</p>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-[var(--m-muted)]">
                  <button
                    type="button"
                    onClick={() => setLiked((prev) => ({ ...prev, [post.id]: !prev[post.id] }))}
                    className="flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                    style={{ color: isLiked ? 'var(--m-accent)' : 'var(--m-muted)' }}
                  >
                    <Heart className="h-3 w-3" fill={isLiked ? 'currentColor' : 'none'} aria-hidden="true" />
                    <span className="tabular-nums">{post.likes + (isLiked ? 1 : 0)}</span>
                  </button>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="h-3 w-3" aria-hidden="true" />
                    4
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </PhoneFrame>
  );
}
