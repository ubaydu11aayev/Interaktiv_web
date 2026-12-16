/* Windows bayroq emojilarini ko'rsatmaydi — shuning uchun SVG */
const FLAGS = {
  uz: (
    <>
      <path fill="#1EB53A" d="M0 0h24v16H0z" /><path fill="#fff" d="M0 0h24v10.4H0z" /><path fill="#0099B5" d="M0 0h24v5H0z" />
      <path fill="#CE1126" d="M0 5h24v.5H0zM0 10.4h24v.5H0z" />
      <circle cx="4.4" cy="2.5" r="1.7" fill="#fff" /><circle cx="5.1" cy="2.5" r="1.7" fill="#0099B5" />
    </>
  ),
  ru: <><path fill="#fff" d="M0 0h24v16H0z" /><path fill="#0039A6" d="M0 5.33h24V16H0z" /><path fill="#D52B1E" d="M0 10.66h24V16H0z" /></>,
  en: (
    <>
      <path fill="#fff" d="M0 0h24v16H0z" />
      <path stroke="#C8323F" strokeWidth="1.23" d="M0 .62h24M0 3.08h24M0 5.54h24M0 8h24M0 10.46h24M0 12.92h24M0 15.38h24" />
      <path fill="#3C3B6E" d="M0 0h10.4v8.62H0z" />
      <path stroke="#fff" strokeWidth=".9" strokeLinecap="round" strokeDasharray="0 1.95" d="M1.3 1.4h8M2.3 2.85h6.1M1.3 4.3h8M2.3 5.75h6.1M1.3 7.2h8" />
    </>
  )
};

export default function Flag({ id }) {
  return <svg className="flag" viewBox="0 0 24 16" aria-hidden="true" focusable="false">{FLAGS[id]}</svg>;
}
