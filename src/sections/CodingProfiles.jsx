import Counter from '@/components/Counter';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CODING_PROFILE_DATA, GITHUB_REPO_COUNT, GITHUB_USERNAME } from '../config/data';

const CACHE_TTL_MS = 30 * 60 * 1000;

function CodingProfiles() {
  const [start, setStart] = useState(false); // used for counter
  const [githubRepoCount, setGithubRepoCount] = useState(GITHUB_REPO_COUNT);

  useEffect(() => {
    const cacheKey = `github_repos_${GITHUB_USERNAME}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const { count, timestamp } = JSON.parse(cached);
        if (typeof count === 'number' && Date.now() - timestamp < CACHE_TTL_MS) {
          setGithubRepoCount(count);
          return;
        }
      }
    } catch {
      // Ignore storage errors and fall back to network fetch
    }

    const controller = new AbortController();

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.public_repos === 'number') {
          setGithubRepoCount(data.public_repos);
          try {
            sessionStorage.setItem(
              cacheKey,
              JSON.stringify({ count: data.public_repos, timestamp: Date.now() })
            );
          } catch {
            // Ignore storage errors
          }
        }
      })
      .catch(() => {
        // Keep fallback GITHUB_REPO_COUNT if offline or rate-limited
      });

    return () => controller.abort();
  }, []);

  return (
    <motion.section
      id="coding-profiles"
      onViewportEnter={() => setStart(true)}
      viewport={{ once: true, amount: 0.6 }}
      className="w-full min-h-[100px] px-6 flex items-center justify-center xl:justify-normal xl:ml-10 md:mb-0 mt- mb-5"
    >
      <div className="flex flex-col md:flex-row flex-wrap items-center gap-10 lg:gap-20">
        {CODING_PROFILE_DATA.map((prof, idx) => {
          const count = prof.key === 'githubRepos' ? githubRepoCount : prof?.count;
          return (
            <div key={prof.key || idx} className="coding-stats text-center">
              <h1 className="text-gray-400 text-sm font-space tracking-widest mb-3">
                {prof?.title}
              </h1>
              <span className="inline-block text-white text-5xl font-bold">
                <Counter value={count} start={start} /> {count >= 10 ? <span className='text-lime-300'>+</span> : ''}
              </span>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}

export default CodingProfiles;