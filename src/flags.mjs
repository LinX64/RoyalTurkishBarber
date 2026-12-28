const flag = (viewBox, body) => `<svg class="flag" viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;

export const FLAGS = {
  pl: flag("0 0 24 16", '<path fill="#fff" d="M0 0h24v8H0z"/><path fill="#dc143c" d="M0 8h24v8H0z"/>'),
  en: flag("0 0 60 40", '<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="m0 0 60 40M60 0 0 40"/><path stroke="#c8102e" stroke-width="3" d="m0 0 60 40M60 0 0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/>'),
  tr: flag("0 0 24 16", '<path fill="#e30a17" d="M0 0h24v16H0z"/><circle cx="8.5" cy="8" r="4" fill="#fff"/><circle cx="9.5" cy="8" r="3.2" fill="#e30a17"/><path fill="#fff" d="m11.7 8 3.6 1.2-2.2-3.1v3.8l2.2-3.1z"/>'),
  uk: flag("0 0 24 16", '<path fill="#0057b7" d="M0 0h24v8H0z"/><path fill="#ffd700" d="M0 8h24v8H0z"/>'),
  ru: flag("0 0 24 16", '<path fill="#fff" d="M0 0h24v6H0z"/><path fill="#0039a6" d="M0 5.3h24v5.4H0z"/><path fill="#d52b1e" d="M0 10.7h24V16H0z"/>')
};
