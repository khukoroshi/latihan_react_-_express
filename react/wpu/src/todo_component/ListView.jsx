import { useState } from 'react';

export default function ListView({items, onDeleteItem, onToggleItem, onClearItems}){
  const [sortBy, setSortBy] = useState('input');

  let sortedItems = [...items]; // copy supaya tidak merusak array asli

  switch (sortBy) {
    case 'nasc':
      sortedItems.sort((a, b) => a.list.localeCompare(b.list)); // A → Z
      break;

    case 'ndesc':
      sortedItems.sort((a, b) => b.list.localeCompare(a.list)); // Z → A
      break;

    case 'checked':
      // true → false
      sortedItems.sort((a, b) => a.checked - b.checked);
      break;

    default:
      // by input (no sort)
      break;
  }

  return(
    <>
      <div className="list-todo">
        <ul>
        {sortedItems.map((item) => (
          <Item 
            item={item} 
            key={item.id} 
            deleteItem={onDeleteItem} 
            toggleItem={onToggleItem}
          />
        ))}
        </ul>
      </div>

      <div className="view-todo">
        <select 
          className="arrange" 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="input">by input</option>
          <option value="nasc">by name (asc)</option>
          <option value="ndesc">by name (desc)</option>
          <option value="checked">by checked</option>
        </select>

        <button onClick={onClearItems}>bersihkan</button>
      </div>
    </>
  );
}

function Item({item, deleteItem, toggleItem}) {
  return(
    <li key={item.id}>
      <input type="checkbox" checked={item.checked} onChange={()=> toggleItem(item.id)}/>
      <span>
        {item.tier}, {item.list}
      </span>
      <button onClick={() => deleteItem(item.id)}>&times;</button>
    </li>
  );
}