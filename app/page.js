'use client'
import { useEffect, useState } from 'react'

export default function Home() {
  const [posts, setPosts] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const load = async () => {
    const res = await fetch('/api/posts')
    const data = await res.json()
    setPosts(data)
  }

  const create = async () => {
    await fetch('/api/posts', {
      method: 'POST',
      body: JSON.stringify({ title, content })
    })
    setTitle('')
    setContent('')
    load()
  }

  const remove = async (id) => {
    await fetch('/api/posts', {
      method: 'DELETE',
      body: JSON.stringify({ id })
    })
    load()
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div style={{ padding: 20 }}>
      <h1>Blog Demo</h1>

      <input
        placeholder="Judul"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <br />
      <textarea
        placeholder="Isi"
        value={content}
        onChange={e => setContent(e.target.value)}
      />
      <br />
      <button onClick={create}>Tambah</button>

      <hr />

      {posts.map(p => (
        <div key={p.id}>
          <h3>{p.title}</h3>
          <p>{p.content}</p>
          <button onClick={() => remove(p.id)}>Hapus</button>
        </div>
      ))}
    </div>
  )
}