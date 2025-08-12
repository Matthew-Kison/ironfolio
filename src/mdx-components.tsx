import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    h1: ({ children, ...props }) => (
      <h1 className="mt-12 mb-8 first:mt-0" {...props}>
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2 className="mt-10 mb-6 first:mt-0" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className="mt-8 mb-4 first:mt-0" {...props}>
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p className="mb-6 last:mb-0" {...props}>
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul className="mb-6 space-y-2 last:mb-0" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="mb-6 space-y-2 last:mb-0" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="ml-4" {...props}>
        {children}
      </li>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote className="mb-6 border-l-4 border-gold pl-4 italic text-muted last:mb-0" {...props}>
        {children}
      </blockquote>
    ),
    hr: ({ ...props }) => <hr className="my-8 border-gold-edge/30" {...props} />,
    pre: ({ children, ...props }) => (
      <pre className="mb-6 last:mb-0" {...props}>
        {children}
      </pre>
    ),
  };
}
