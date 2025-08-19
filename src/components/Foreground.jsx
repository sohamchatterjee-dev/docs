import React, { useRef } from 'react'
import Card from './Card'

function Foreground() {

    const ref = useRef(null);

  const data = [
    {
        desc: 'lorem ipsum dolor sit amet consectetur adipisicing.',
        filesize: ".9mb",
        close: true,
        tag: { isOpen : true, tagTitle: "Download Now", tagColor: "green"}
    },

    {
        desc: 'lorem ipsum dolor sit amet consectetur adipisicing.',
        filesize: ".9mb",
        close: true,
        tag: { isOpen : true, tagTitle: "Download Now", tagColor: "blue"}
    },

    {
        desc: 'lorem ipsum dolor sit amet consectetur adipisicing.',
        filesize: ".9mb",
        close: true,
        tag: { isOpen : false, tagTitle: "Upload", tagColor: "green"}
    }
  ];

  return (
    <div ref={ref} className='fixed top-0 left-0 z-[3] w-full h-full flex gap-7 flex-wrap p-4 bg-sky-900/50'>
      {data.map((item, index) => (
        <Card data={item} reference={ref} />
      ))}   
    </div>
  )
}

export default Foreground;