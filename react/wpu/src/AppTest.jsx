import { useState } from 'react'
import miyabi from './assets/IMG_3004.GIF'
// import viteLogo from '/vite.svg'

function Gbr() {
  return <img src={miyabi} alt="miyabi" />;
}
function User() {
  const user = {
    nama : 'haikal',
    umur : '18',
    foto : '/gbr/125157423_p2.png'
  };
  return (
    
    <ul>
      <li>Nama : {user.nama}</li>
      <li>Umur : {user.umur}</li>
      <li>
        <img src={user.foto} alt="viteLogo" height='300px'/>
      </li>
    </ul>
  
  );
}

const mainCharacters = [
  {name: "Uzumaki Naruto", id: 1, in: "Naruto Shippuden", itsMan: true},
  {name: "Yoroizuka Mizore", id: 2, in: "Liz to Aoi Tori", itsMan: false},
  {name: "Kato Megimi", id: 3, in: "Saekano", itsMan: false},
  {name: "Krai Andrei", id: 4, in: "Nageki no Bourei wa intai Shita", itsMan: true},
  {name: "Ayanokouji Kyotaka", id: 5, in: "Classroom of the Ellite", itsMan: true},
  {name: "Goto Hitori", id: 6, in: "Bocchi the rock", itsMan: false}
];

function MyButton({nomer, inClick}) {
     
  return (
    <button onClick={inClick}>
      Diklik {nomer} kali
    </button>
  );
}

function AppTest() {
  const [count, setCount] = useState(0);
  function handelClick(){
    setCount(count + 1);
  }
  let data = count; 
  let content;

  if(data <= 10){
    content = <Gbr />;
  }else{
    content = <User />;
  }
  
  const listMC = mainCharacters.map(MC =>
    <li
      key={MC.id}
      style={{color: MC.itsMan ? "red" : "purple"}}
    >
      {MC.name} dari {MC.in}
    </li>
  );
  return (
    <>
      <div>
        <h1>ini percobaan ke 2 menggunakan react</h1>
        {/* <button onClick={handelClick}>{count}</button> */}
        <MyButton nomer={data} inClick={handelClick}/>
        <div>
          {content}
          {/* <img src={miyabi} alt="" /> */}
          <br/>
          <ul>
            {listMC}
          </ul>
        </div>
      </div>  
    </>
  )
}

export default AppTest
