import { compileMDX } from 'next-mdx-remote/rsc'
import { ComponentProps } from 'react'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkUnwrapImages from 'remark-unwrap-images'

import { ExternalLink } from '@/components/Atom'

function MdxLink({ href = '', ...props }: ComponentProps<'a'>) {
  if (/^https?:\/\//.test(href)) return <ExternalLink href={href} {...props} />
  return <a href={href} {...props} />
}

const components = {
  a: MdxLink,
  ExternalLink,
}

export function compilePostMdx<TFrontmatter>(source: string) {
  return compileMDX<TFrontmatter>({
    source,
    components,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkUnwrapImages],
        rehypePlugins: [
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          [rehypePrettyCode as any, { theme: 'one-dark-pro' }],
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: 'append',
              properties: {
                className: ['anchor-link'],
                ariaLabel: 'Permalink to section',
              },
            },
          ],
        ],
      },
    },
  })
}
