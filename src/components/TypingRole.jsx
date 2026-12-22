import React, { useEffect, useState } from 'react';

export default function TypingRole({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const typingSpeed = isDeleting ? 38 : 72;
    const pauseBeforeDelete = 1750;
    const pauseBeforeNext = 320;

    let timer;

    if (!isDeleting && text === current) {
      timer = setTimeout(() => setIsDeleting(true), pauseBeforeDelete);
    } else if (isDeleting && text === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, pauseBeforeNext);
    } else {
      timer = setTimeout(() => {
        setText((prev) =>
          isDeleting
            ? current.slice(0, prev.length - 1)
            : current.slice(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles]);

  return (
    <span className="inline-flex min-h-[1.5em] items-center">
      <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text font-semibold text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-purple-400">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="typing-cursor ml-1 inline-block h-6 w-[2.5px] rounded-full bg-blue-600 dark:bg-cyan-400"
      />
    </span>
  );
}
