'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function ContentReloader() {
  const router = useRouter()

  useEffect(() => {
    const events = new EventSource('/api/dev/content-reload')
    events.onmessage = () => router.refresh()
    return () => events.close()
  }, [router])

  return null
}
