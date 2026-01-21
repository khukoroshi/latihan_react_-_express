import { useState } from 'react';
import './style/AppToDo.css'

import Header from "./todo_component/Header";
import FormToDo from "./todo_component/Form";
import ListView from "./todo_component/ListView";
import Footer from "./todo_component/Footer";

const listItem = [
  {
    id: 1,
    list: 'ngoding',
    checked: false,
    tier: 1,
  },
  {
    id: 2,
    list: 'makan',
    checked: false,
    tier: 3,
  },
  {
    id: 3,
    list: 'tidur',
    checked: true,
    tier: 2,
  },
];



export default function ToDoList() {
  const [items, setItems] = useState(listItem);

  function hendleAddItem(item) {
    setItems([...items, item]);
  }
 
  function handleDeleteItem(idItem){
    // setItems((items.filter(item => item.id !== idItem)));
    setItems((items) => items.filter((item) => item.id !== idItem));
  }

  function handleToggleItem(idItem) {
    setItems((items) => items.map(
      (item) => (item.id === idItem ? {...item, checked: !item.checked} : item)
    ));
  }

  function handleClearItems() {
    setItems([]);
  }
  return(
    <div className="to-do">
      <Header />
      <FormToDo onAddItem={hendleAddItem}/>
      <ListView items={items} onDeleteItem={handleDeleteItem} onToggleItem={handleToggleItem} onClearItems={handleClearItems}/>
      <Footer items={items}/>
    </div>
  );
}

// ini adalah header

// ini adalah form to-do

// ini adalah List dan action view


// ini adalah item list


// ini adalah footer
