import { useEffect, useState } from 'react'
import { usesVideo } from './events-store'

// Videos are too big for localStorage. The file stays in the browser's IndexedDB
// and the event only keeps its id.
const STORE = 'videos'

function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open('dawat', 1)
    opening.onupgradeneeded = () => opening.result.createObjectStore(STORE)
    opening.onerror = () => reject(opening.error)
    opening.onsuccess = () => {
      const db = opening.result
      const tx = db.transaction(STORE, mode)
      const request = action(tx.objectStore(STORE))
      tx.oncomplete = () => {
        db.close()
        resolve(request.result)
      }
      tx.onabort = () => {
        db.close()
        reject(tx.error)
      }
    }
  })
}

// Removes videos that no event or draft uses any more.
export async function cleanVideos(): Promise<void> {
  const ids = await run('readonly', (store) => store.getAllKeys())
  for (const id of ids) {
    if (!usesVideo(String(id))) await run('readwrite', (store) => store.delete(id))
  }
}

export async function saveVideo(file: File): Promise<string> {
  await cleanVideos()
  const id = `video_${Date.now().toString(36)}`
  await run('readwrite', (store) => store.put(file, id))
  return id
}

// An address the page can play the video from, or null while there is none.
export function useVideoUrl(id: string | undefined): string | null {
  const [video, setVideo] = useState<{ id: string; url: string } | null>(null)

  useEffect(() => {
    if (!id) return
    let url = ''
    let left = false
    run<Blob | undefined>('readonly', (store) => store.get(id)).then(
      (file) => {
        if (!file || left) return
        url = URL.createObjectURL(file)
        setVideo({ id, url: `${url}#t=0.1` }) // shows a picture before it plays
      },
      () => {}, // no video is shown when it can't be read
    )
    return () => {
      left = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [id])

  return video && video.id === id ? video.url : null
}
