import React from "react";

function useLocalStorage(itemName, inicialValue) {

  const [item, setItem] = React.useState(inicialValue);

  const [loading, setLoadin] = React.useState(true);

  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    setTimeout(() =>{
      try{
        const localStorageItem = localStorage.getItem(itemName);
        let parsedItem;

        if(!localStorageItem){
        localStorage.setItem(itemName, JSON.stringify(inicialValue));
        parsedItem = inicialValue;
        }else{
          parsedItem = JSON.parse(localStorageItem)
          setItem(parsedItem);
        }
        setLoadin(false);
      }catch(erorr){
        setLoadin(false);
        setError(true);
      }
    },2700);
// la solicion fue colocar al final el ', []', pero estababien y luego me lanso el warning xc
  }, []);
  
  const saveItem = (newItem) => {
    localStorage.setItem(itemName, JSON.stringify(newItem));
    setItem(newItem);
  };

  return {
    item,
    saveItem,
    loading,
    error
  };
}

export { useLocalStorage};

/*const defaultTodos =[
  {text:'Cortare de pelo',completed:true},
  {text:'Huevito con papas',completed:false},
  {text:'Leyenda de ZELDA',completed:false},
  {text:'ELECTROLITOS',completed:false},
  {text:'Similares',completed:true}
];*/

//localStorage.setItem('TODOS_V1', JSON.stringify(defaulTodos));

/*
Convierte en string Js  *-*--*-*-*-*-*-
JSON.stringify(defaultTodos)

Los convierte en array  *-*-*-*-*-*-*-*
JSON.parse(stringifiedTodos)
*/

//localStorage.removeItem('TODOS_V1');