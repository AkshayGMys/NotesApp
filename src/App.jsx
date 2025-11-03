import { useState } from 'react';
import Beams from './Beams';
import { Trash } from 'lucide-react';


function App() {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [task, setTask] = useState([])


  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({title,details});
    setTask(copyTask);
    console.log(task);
    setDetails('')
    setTitle('');
  };

  const deleteNote = (idx)=>
  {
    const copyTask = [...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }

  return (
    <div className="relative lg:h-screen text-white overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Beams
          beamWidth={2}
          beamHeight={10}
          beamNumber={10}
          lightColor="#ffffff"
          speed={3}
          noiseIntensity={2}
          scale={0.2}
          rotation={0}
        />
      </div>
      <div className="relative lg:flex p-10 z-10">
        <form
          onSubmit={submitHandler}
          className="flex flex-col lg:w-1/2 gap-4 items-start"
        >
          <h1 className='font-bold text-3xl'>Notes.io</h1>
          {/* NotesName INPUT */}
          <input
            className="w-full px-5 py-2 font-bold border-2 border-white rounded-lg"
            type="text"
            placeholder="Enter Notes Heading"
            value = {title}
            onChange = {(e)=>{
                setTitle(e.target.value);
            }}
          />

          {/* Notes INPUT */}
          <textarea
            className="w-full px-5 py-2 font-medium flex items-start border-2 h-40 border-white rounded-lg"
            placeholder="Enter your note"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
          />
          <button
            type="submit"
            className="bg-white w-full text-black px-5 py-2 rounded-lg active:bg-gray-500"
          >
            Add Notes
          </button>
        </form>

        <div className="h-140 lg:w-1/2 p-3 rounded-2xl pt-3 m-5 mb-30 lg:mt-0 lg:ml-10">
          <h1 className="text-4xl mb-5 font-bold flex justify-center">Your notes</h1>
          <div className="flex flex-wrap h-118  overflow-auto pl-3 pr-3 gap-5">
            {task.map((elem,idx)=>{
              return <div key={idx}  className=" w-40 h-55 rounded-2xl bg-white flex flex-col justify-between opacity-70 p-3 overflow-auto ">
                <div>
                  <h1 className='flex justify-between text-2xl text-black leading-tight font-bold'>
                    {elem.title} 
                  </h1>
                  <p className='text-gray-600 leading-tight mt-2 font-medium'>{elem.details}</p>
                </div>
                  <Trash 
                    color='white' 
                    className=' p-1 mx-2 bg-gray-700 rounded-full m-1 w-15 self-center' 
                    strokeWidth={3} 
                    size={25}
                    onClick={(idx)=>{
                      deleteNote(idx);
                    }}
                  />
              </div>
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
