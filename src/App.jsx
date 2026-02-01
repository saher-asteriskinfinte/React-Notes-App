import React, { useState } from 'react'

const App = () => {
  function submitHandler(e){
    e.preventDefault();
    
    const copyTask = [...task];
    copyTask.push({title,details});
    console.log(copyTask);
    settask(copyTask);
    console.log(copyTask);
    

    settitle("");
    setdetails("");
  }

  function deleteNote(idx){
const copyTask=[...task];
copyTask.splice(idx,1);
settask(copyTask);
}

 const [title, settitle] = useState("");
 const [details, setdetails] = useState("");
 const [task, settask] = useState([]);

    return (
    <div className=' bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className='flex flex-col gap-4 p-10 pb-6 '>
           <h1 className=' pt-0 text-2xl font-bold'>Add Notes</h1>
           {/* first input */}
        <input type="text" className='px-5 outline-none py-2 border-2 rounded' placeholder='Enter Task Heading' value={title} onChange={(e)=>{
          settitle(e.target.value);
        }} />
        {/* details of first input */}
        <textarea name="" type="text" className='px-5 outline-none py-6 border-2 rounded' placeholder='Enter details' value={details} onChange={(e)=>{
          setdetails(e.target.value);
        }}></textarea>
        <button className='bg-white active:scale-95 active:bg-gray-800 active:text-white text-black outline-none px-5 py-2'>Add Notes</button>
      </form>
      <h1 className='pl-10 pb-4 pt-0 text-2xl underline font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap gap-6 p-10 pt-0'>
        {task.map((elem,idx)=>{
          return <div key={idx} className='h-60 flex flex-col  justify-between w-50 bg-white text-black rounded-2xl p-2 overflow-hidden'>
            <div><h1 className='text-center mb-2 text-nowrap text-[0.75rem] truncate font-extrabold'>{elem.title}</h1>
            <p className='text-[0.75rem] text-gray-700 truncate text-wrap'>{elem.details}</p></div>
            <button onClick={()=>{
              deleteNote(idx);
            }} className='bg-red-600 text-white p-2 py-2 rounded text-[0.65rem] px-10 ml-1'>Delete Note</button>
          </div>;
        })}
      </div>
    </div>
  )
}

export default App