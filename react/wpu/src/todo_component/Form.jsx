import { useState } from 'react';

export default function FormToDo({onAddItem}){
  const [name, setName] = useState('');
  const [tier, setTier] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name) return; 
    const submit = {id : Date.now(), list : name, tier, checked : false}
    onAddItem(submit);
    console.log(submit);

    setName('');
    setTier(1);
  }

  const tierList = [...Array(3)].map((_,i) => (
    <option value={ i + 1 } key={ i + 1 }>
      { i + 1 }
    </option>
  ));
  return(
    <form className="add-form" onSubmit={handleSubmit}>
      <input type="text" placeholder='testing' value={name} onChange={(e) => setName(e.target.value)} />
      <select value={tier} onChange={(e) => setTier(Number(e.target.value))}>
        {tierList}
      </select>
      <button>Add</button>
    </form>
  );
}
