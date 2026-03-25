import { useState, useEffect } from 'react'
import FolderList from './components/FolderList'
import FileViewer from './components/FileViewer'

export default function App() {
  const [data, setData] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      setData([
        { id: 1, name: 'Documents', files: ['resume.pdf', 'notes.txt'] },
        { id: 2, name: 'Images', files: ['photo1.png', 'photo2.jpg'] },
        { id: 3, name: 'Projects', files: ['app.js', 'index.html'] }
      ])
      setLoading(false)
    }, 1500)
  }, [])

  return (
    <div className="container">
      <h1>Folder Architect</h1>
      {loading ? (
        <p>Retrieving data. Wait a few seconds and try to cut or copy again.</p>
      ) : (
        <div className="layout">
          <FolderList data={data} onSelect={setSelected} />
          <FileViewer folder={selected} />
        </div>
      )}
    </div>
  )
}