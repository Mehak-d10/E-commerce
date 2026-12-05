import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from '../Redux/counterslice';

export default function Counter() {
    const count = useSelector(state=> state.counter.count)
    const dispatch = useDispatch();
  return (
    <div>
       <p>counter:{count}</p>
      <button onClick={()=>{dispatch(increment())}}>increment</button>
      <button onClick={()=>{dispatch(decrement())}}>drecrement</button>
      <button onClick={()=>{dispatch(reset())}}>reset</button>
    </div>
  )
}
