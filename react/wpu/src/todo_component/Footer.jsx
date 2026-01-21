export default function Footer({items}) {
  let text;
  
  const totalItems = items.length;
  const checkedItems = items.filter((item) => item.checked).length; 
  const percentage = Math.round((checkedItems / totalItems) * 100);

  items.length ? text = "ada "+totalItems+" list, "+checkedItems+" sudah selesai ("+percentage+"%)" : text = "List masih kosong";  
  return (
    <div className="notiv">
      <h3>{text}</h3>
    </div>
  );
}