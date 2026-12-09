import React from 'react';
import loadingGif from '../img/hi.gif';
import './TodosLoading.css';

function TodosLoading(){
  return(
    <div className='contenedor-loading'>
        <img className='cargandotabla' src={loadingGif} alt='Cargando...' />
    </div>
    
  );
}
  export {TodosLoading};