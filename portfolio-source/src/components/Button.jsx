import React from 'react';

// Adapt the shadcn Button variant pattern to the portfolio's existing CSS tokens.
export function Button({ href, variant = 'primary', children, ...props }) {
  const className = `button button-${variant}`;

  if (href !== undefined) {
    return <a {...props} className={className} href={href}>{children}</a>;
  }

  return <button type="button" {...props} className={className}>{children}</button>;
}
