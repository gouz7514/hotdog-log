import { IconInstagram, IconLinkedIn, IconThreads } from '../Icon'

export function Footer() {
  return (
    <footer className="relative bottom-8 flex w-full flex-col items-center">
      <div className="mt-10 flex items-center gap-4">
        <a
          href="https://www.linkedin.com/in/hakjae"
          target="_blank"
          rel="noopener"
        >
          <IconLinkedIn className="size-[24px]" />
        </a>
        <a
          href="https://www.instagram.com/coffeerro"
          target="_blank"
          rel="noopener"
        >
          <IconInstagram className="size-[24px]" />
        </a>
        <a
          href="https://www.threads.com/@coffeerro"
          target="_blank"
          rel="noopener"
        >
          <IconThreads className="size-[24px]" />
        </a>
      </div>
    </footer>
  )
}
