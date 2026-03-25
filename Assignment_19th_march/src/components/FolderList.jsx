export default function FolderList({ data, onSelect }) {
  return (
    <div className="folders">
      <h2>Folders</h2>
      {data.map(folder => (
        <div key={folder.id} onClick={() => onSelect(folder)} className="folder">
          {folder.name}
        </div>
      ))}
    </div>
  )
}