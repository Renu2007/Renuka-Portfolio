import { useEffect, useState } from 'react';
import { HERO_ROLES } from '../data/portfolio';

export function RoleRotator() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(HERO_ROLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const currentRole = HERO_ROLES[roleIndex];

    if (!isDeleting && charCount === currentRole.length) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), 1900);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && charCount === 0) {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
      }, 220);
      return () => window.clearTimeout(nextTimer);
    }

    const speed = isDeleting ? 34 : 58;
    const stepTimer = window.setTimeout(() => {
      setCharCount((prev) => prev + (isDeleting ? -1 : 1));
    }, speed);

    return () => window.clearTimeout(stepTimer);
  }, [charCount, isDeleting, roleIndex, reducedMotion]);

  if (reducedMotion) {
    return (
      <p className="font-mono text-sm sm:text-base font-medium text-[#38BDF8]">
        {HERO_ROLES.join(' · ')}
      </p>
    );
  }

  const displayText = HERO_ROLES[roleIndex].slice(0, charCount);

  return (
    <p
      className="font-mono text-sm sm:text-base font-medium text-[#38BDF8] min-h-[1.75rem]"
      aria-live="polite"
    >
      <span>{displayText}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[2px] h-[1em] align-middle ml-1 bg-[#22D3EE] opacity-85"
      />
    </p>
  );
}
