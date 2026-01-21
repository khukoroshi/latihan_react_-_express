

export default function BoxOpen({isOpen, content, onToggleOpen, idOpen}) {
  return(
    <div className="box">
      <button className="btn-toggle" onClick={() => onToggleOpen((open) => !open, idOpen)}>
        {isOpen ? '–' : '+'}
      </button>
      {isOpen && (
        {content}
      )}
    </div>
  );
}