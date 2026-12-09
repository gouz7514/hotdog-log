import { compileMDX } from 'next-mdx-remote/rsc'
import { ComponentProps } from 'react'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkUnwrapImages from 'remark-unwrap-images'

import { ExternalLink } from '@/components/Atom'

// [텍스트](url)로 쓴 링크도 외부 주소면 ExternalLink로 렌더링한다
function MdxLink({ href = '', ...props }: ComponentProps<'a'>) {
  if (/^https?:\/\//.test(href)) return <ExternalLink href={href} {...props} />
  return <a href={href} {...props} />
}

// MDX 글 안에서 쓸 수 있는 컴포넌트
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
          // rehype-pretty-code가 구버전 unified 타입을 써서 directoryToHtml과 같은 방식으로 우회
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
