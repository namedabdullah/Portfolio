/**
 * Inline, render-blocking script that sets the theme class on <html> BEFORE
 * the browser paints — preventing a flash of the wrong theme. Reads a saved
 * preference, else falls back to the OS setting, else dark.
 * Must be the first thing in <body>.
 */
export function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}var e=document.documentElement;e.classList.remove('light','dark');e.classList.add(t);}catch(_){document.documentElement.classList.add('dark');}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
