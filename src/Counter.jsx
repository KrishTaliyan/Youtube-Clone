import {useState} from 'react';
function Counter(){
  const [count, setCount] = useState(0);
  return(
    <>
    <section className="h-screen w-screen bg-gray-100">
    <div className='flex flex-col justify-center items-center cols-6 text-3xl font-bold text-gray-700 mt-10 '>
      
      {/* <h1 className="text-5xl text-yellow-900 underline hover:text-red-500">Hello Krish</h1> */}
      <h1>Count: {count}</h1>
      
      <button className='border w-fit' onClick= {() => setCount(count+1)} >Increment me</button>
      <button className='border w-fit' onClick= {() => setCount(count+1)} >Increment me</button>
      <button className='border w-fit mt-2 ' onClick= {() => setCount(count-1)} >Decrement me</button>
    </div>
    </section>
    </>
  )
}
export default Counter;