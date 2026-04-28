import { useState } from "react"
import img from './assets/img.svg'
import Text from './ui/Text';


function App() {

  const [count, setCount] = useState(0);
  const [show, setShow] = useState(false);
  const [text, setText] = useState('');

  return (
    <>
      <div className="mx-10 my-10">
        <div className="border-b border-b-[#C1B5B5] pb-10">
          <Text text='Count' />
          <div className="flex gap-5 mt-5">
            <button onClick={() => setCount(count + 1)} className="cursor-pointer bg-[#D9D9D9] px-6 py-1 rounded-lg">+</button>
            <p>{count}</p>
            <button onClick={() => setCount(count > 0 ? count - 1 : 0)} className="cursor-pointer bg-[#D9D9D9] px-6 py-1 rounded-lg">-</button>
          </div>
        </div>

        <div className="flex flex-col gap-5 mt-16 border-b border-b-[#C1B5B5] pb-10">
          <Text text='Hidden Component' />
          <div className="flex gap-5">
            <button className="w-[120px] py-1 bg-[#000] rounded-lg text-white cursor-pointer" onClick={() => setShow(false)}>Hidden</button>
            <button className="w-[120px]  py-1 bg-[#5775F7] rounded-lg text-white cursor-pointer" onClick={() => setShow(true)}>Show</button>
          </div>
          {show && (
            <div className="min-sm:pl-10">
              <p className="mb-2">Hello my name is Marslikbola</p>
              <img src={img} alt="" />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5 mt-16">
          <Text text='Input Change' />
          <input type="text" placeholder="Text here" value={text} onChange={(e) => setText(e.target.value)} className="w-fit border outline-none rounded-xl py-1 pl-2" />
          <h1 className="text-wrap"><span className="font-bold pr-2">Your text:</span>{text}</h1>
        </div>
      </div>
    </>
  )
}

export default App