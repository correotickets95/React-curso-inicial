import React from "react";
import { useLocalStorage } from "./useLocalStorage";

const TodoContext = React.createContext();

function TodoProvider({ children }) {

  const {
    item: todos,
    saveItem: saveTodos,
    loading,
    error,
  } = useLocalStorage('TODOS_V1', []);

  const [searchValue, setSerchValue] = React.useState('');
  
  const [openModal, setOpenModal] = React.useState(false);

// VALIDA CUANDOT TODOS ESTAN COMPLETADOS (TRUE)
  const completedTodos = todos.filter(
    todo => !!todo.completed
  ).length;
 
  // NOS DA EL VALOR DE CUNATOS TODOS EXISTEN 
  const totalTodos= todos.length;

  // Filtra los valores con el searched
  const searchedTodos = todos.filter(
    (todo) => {
      // hace las letras minusculas todas para su validacion
      const todoText = todo.text.toLowerCase();
      const searchTodo= searchValue.toLowerCase();
      return todoText.includes(searchTodo)
    }
  );

  const addTodo = (text) => {
    const newTodos=[...todos] // Con [...] Obtienes una copia del estado del array de todos
    newTodos.push({
      text,
      completed: false,
    });
    saveTodos(newTodos);
  }

  const completeTodo = (text) => {
    const newTodos=[...todos] // Con [...] Obtienes una copia del estado del array de todos
    const todoIndex = newTodos.findIndex(
      (todo) => todo.text === text
    );
    newTodos[todoIndex].completed=true;
    saveTodos(newTodos);
  };
  
  const deleteTodo = (text) => {
    const newTodos=[...todos] // Con [...] Obtienes una copia del estado del array de todos
    const todoIndex = newTodos.findIndex(
      (todo) => todo.text === text
    );
    newTodos.splice(todoIndex, 1);
    saveTodos(newTodos);
  };

    return(
        <TodoContext.Provider value={{
          completedTodos,
          totalTodos,
          searchValue,
          setSerchValue,
          searchedTodos,
          completeTodo,
          addTodo,
          deleteTodo,
          loading,
          error,
          openModal,
          setOpenModal,
        }}>
          {children}
        </TodoContext.Provider>
    );
}



export {TodoContext, TodoProvider};