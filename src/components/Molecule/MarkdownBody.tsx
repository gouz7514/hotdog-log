'use client'

import { MouseEvent, ReactNode, useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'

interface MarkdownBodyProps {
  children: ReactNode
}

interface ZoomedImage {
  src: string
  alt: string
}

// 글 본문. 본문 이미지를 클릭하면 확대·이동 가능한 이미지 뷰어로 보여준다
export function MarkdownBody({ children }: MarkdownBodyProps) {
  const [image, setImage] = useState<ZoomedImage | null>(null)

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const { target } = event
    if (!(target instanceof HTMLImageElement)) return

    setImage({ src: target.currentSrc || target.src, alt: target.alt })
  }

  return (
    <>
      <div
        className="markdown-body [&_img]:cursor-zoom-in"
        onClick={handleClick}
      >
        {children}
      </div>
      <Lightbox
        open={image !== null}
        close={() => setImage(null)}
        slides={image ? [image] : []}
        plugins={[Zoom]}
        zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
        carousel={{ finite: true }}
        controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
        styles={{ container: { backgroundColor: 'rgb(0 0 0 / 0.7)' } }}
        render={{
          buttonPrev: () => null,
          buttonNext: () => null,
          buttonZoom: () => null,
        }}
      />
    </>
  )
}
