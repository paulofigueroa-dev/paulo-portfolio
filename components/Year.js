'use client';

import { useEffect, useState } from 'react';

// Renders the current year on the client so it stays correct on a statically built page.
export default function Year() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
