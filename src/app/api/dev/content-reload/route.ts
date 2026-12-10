import { watch } from 'fs'
import path from 'path'

export function GET(request: Request) {
  if (process.env.NODE_ENV !== 'development') {
    return new Response(null, { status: 404 })
  }

  const contentDirectory = path.join(process.cwd(), 'src/content')
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    start(controller) {
      let timer: ReturnType<typeof setTimeout> | undefined

      const watcher = watch(contentDirectory, { recursive: true }, () => {
        clearTimeout(timer)
        timer = setTimeout(() => {
          controller.enqueue(encoder.encode('data: change\n\n'))
        }, 100)
      })

      request.signal.addEventListener('abort', () => {
        clearTimeout(timer)
        watcher.close()
        controller.close()
      })
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
    },
  })
}
