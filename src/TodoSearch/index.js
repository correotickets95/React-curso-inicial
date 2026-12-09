import React from 'react';
import './TodoSearch.css';
import { TodoContext } from '../TodoContext';

function TodoSearch(){
  const {
    setSerchValue,
    searchValue,
  }=React.useContext(TodoContext)

  return(
    <div className='search-input'>
      <input 
        placeholder='Cortar tomates' 
        value={searchValue}
        onChange={
          (event)=>{
          setSerchValue(event.target.value);
          }
        }
      />
    </div> 
  );
}
  export {TodoSearch};