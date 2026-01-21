import { useState } from 'react';
import './style/AppWaifu.css'

const waifus = [
  {
    id: 1,
    nama: '2B',
    gbr: '/gbr/2b.jpeg',
    from: 'Nier Automata',
  },
  {
    id: 2,
    nama: 'Shirakami Fubuki',
    gbr: '/gbr/fubuki.png',
    from: 'Hololive (JP)',
  },
  {
    id: 3,
    nama: 'Gotoh Hitori',
    gbr: '/gbr/hitori.jpeg',
    from: 'Bocchi the rock',
  },
  {
    id: 4,
    nama: 'Shiina Hiyori',
    gbr: '/gbr/hiyori.jpg',
    from: 'Classroom of the Elite',
  },
  {
    id: 5,
    nama: 'Takanashi Izumi',
    gbr: '/gbr/izumi.jpg',
    from: 'Working!',
  },
  {
    id: 6,
    nama: 'Makima',
    gbr: '/gbr/makima.jpeg',
    from: 'Chainsaw Man',
  },
  {
    id: 7,
    nama: 'kato Megumi',
    gbr: '/gbr/megumi.jpeg',
    from: 'Saenai Heroin no sodateka',
  },
  {
    id: 8,
    nama: 'Hatsune Miku',
    gbr: '/gbr/miku.jpg',
    from: 'Vocaloid',
  },
  {
    id: 9,
    nama: 'Yoroizuka Mizore',
    gbr: '/gbr/mizore.jpg',
    from: 'Liz to Aoi Tori',
  },
  {
    id: 10,
    nama: 'Nanashi Mumei',
    gbr: '/gbr/mumei.jpg',
    from: 'Hololive (EN)',
  },
  {
    id: 11,
    nama: 'Siesta',
    gbr: '/gbr/siesta.jpeg',
    from: 'Tantei wa mou Shindeiru',
  },
  {
    id: 12,
    nama: 'Violet Evergarden',
    gbr: '/gbr/violet.jpeg',
    from: 'Violet Evergarden',
  },
];

// console.log(waifus[0]);
export default function AppWaifu() {
  const [content1, setContent1] = useState(true);
  const [content2, setContent2] = useState(true);
  const [waifuSelect, setWaifuSelect] = useState(waifus[0]);

  function handleWaifuClick(id) {
    const waifu_id = waifus.filter((waifu) => waifu.id === id);
    setWaifuSelect(waifu_id[0]);
  }

  return (
    <div id='waifu' className="container">
      <div className="content">
        <button onClick={() => setContent1(!content1)} className='toggle-act'>{content1 ? '-' : '+'}</button>
        <ul style={content1 ? {} : { display: 'none' }}>
          {waifus.map((waifu) => (
            <li key={waifu.id}>
              <button onClick={() => handleWaifuClick(waifu.id)}>{waifu.nama}</button>
            </li>
          ))}
        </ul>
      </div>
      <div className="content">
        <button onClick={() => setContent2(!content2)} className='toggle-act'>{content2 ? '-' : '+'}</button>
        {content2 && (
          <div className="descripsi">
            <div className="text">
              <ul>
                <li>
                  nama : {waifuSelect.nama}
                </li>
                <li>
                  from : {waifuSelect.from}
                </li>
              </ul>
            </div>
            <img src={waifuSelect.gbr} alt={waifuSelect.nama} />
          </div>
        )}
      </div>
    </div>
  );
}