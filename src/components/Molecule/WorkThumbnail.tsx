import Image from 'next/image'

interface WorkThumbnailProps {
  title: string
  image?: string
  className?: string
}

export function WorkThumbnail({
  title,
  image,
  className = '',
}: WorkThumbnailProps) {
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-[12%] bg-black ${className}`}
    >
      {image ? (
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 50vw, 240px"
          className="object-cover"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-[1.4rem] text-white">
          $ {title}
        </span>
      )}
    </div>
  )
}
