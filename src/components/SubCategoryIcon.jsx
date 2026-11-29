const paths = {
  kahvaltı: <><path d="M4 12h16l-2 7H6l-2-7ZM3 21h18M8 5v3m4-5v5m4-3v3" /><path d="M7 12a5 5 0 0 1 10 0" /></>,
  restoran: <><path d="M4 19h16M6 15a6 6 0 0 1 12 0H6ZM12 7V5m-1 0h2M3 16h18" /></>,
  meyhane: <><path d="M6 3h4v7a4 4 0 0 1-8 0V3h4ZM6 14v7m-3 0h6M15 4h6l-1 16h-4L15 4Zm1 5h4" /></>,
  "fast-food": <><path d="M4 10a8 8 0 0 1 16 0H4ZM3 14h18M4 18h16l-1 3H5l-1-3Z" /><path d="M8 6h.01M12 5h.01M16 6h.01" /></>,
  "halk plajı": <><path d="M3 11a9 9 0 0 1 18 0H3ZM12 3v18M4 21h16M2 17c2-2 4 2 6 0m8 0c2-2 4 2 6 0" /></>,
  "beach club": <><path d="m5 10 5 6h10M4 19h16M10 16l-3 5m12-5 2 5M16 3h6l-3 5-3-5Zm3 5v4m-2 0h4" /></>,
  "tarih&kültür": <><path d="m3 7 9-4 9 4H3ZM3 21h18M5 18h14M6 10v8m6-8v8m6-8v8" /></>,
  "doğa&manzara": <><path d="m2 20 7-13 5 8 3-5 5 10H2Zm4-6 3 1 2-2" /><circle cx="17" cy="5" r="2" /></>,
  "gece kulübü": <><path d="M9 17V5l11-2v12M9 8l11-2" /><ellipse cx="6" cy="18" rx="3" ry="2.5" /><ellipse cx="17" cy="16" rx="3" ry="2.5" /><path d="M3 3v4M1 5h4" /></>,
  "bar & pub": <><path d="M4 4h12v16H4V4ZM16 7h3a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-3M8 8v8m4-8v8M4 4c1-3 4-3 6-1 2-2 5-1 6 1" /></>,
}

export default function SubCategoryIcon({ category }) {
  return <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[category]}</svg>
}
