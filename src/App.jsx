  import React from "react";

import { useDispatch, useSelector } from "react-redux";

import { Decrement, Increment } from "./redux/features/counterSlice";

const App = () => {
  const Dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  console.log(count);

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 font-sans">
      <div className="bg-white p-10 rounded-2xl shadow-2xl text-center w-72">
        <h2 className="text-2xl font-semibold text-gray-800 mb-5">Counter</h2>

        <div className="text-5xl font-bold text-gray-700 mb-8">{count}</div>

        <div className="flex justify-between gap-3">
            <button
            onClick={() => [Dispatch(Increment())]}
            className="flex-1 py-3 text-xl rounded-lg bg-green-500 text-white hover:bg-green-600 active:scale-95 transition"
          >
            +
          </button>
          <button
            onClick={() => {
              Dispatch(Decrement());
            }}
            className="flex-1 py-3 text-xl rounded-lg bg-red-500 text-white hover:bg-red-600 active:scale-95 transition"
          >
            -
          </button>

        
        </div>
      </div>
    </div>
  );
};

export default App;
