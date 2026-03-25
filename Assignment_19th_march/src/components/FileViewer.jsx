export default function FileViewer({ folder }) {
  if (!folder) return <div className="files">Select a folder</div>

  return (
    <div className="files">
      <h2>{folder.name}</h2>
      {folder.files.map((file, index) => (
        <div key={index} className="file">{file}</div>
      ))}
    </div>
  )
}