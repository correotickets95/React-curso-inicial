import React from "react";
import "./TodoForm.css";
import { TodoContext } from "../TodoContext";
import { BsTrashFill } from "react-icons/bs";

function TodoForm() {


    const {
        addTodo,
        setOpenModal,
    } = React.useContext(TodoContext);
    const [newTodoValue, setNewTodoValue] = React.useState('');

    const onSubmit = (event) => {
        event.preventDefault();
        addTodo(newTodoValue);
        setOpenModal(false);
    };

    const onCancel = () => {
        setOpenModal(false);
    };

    const onChange = (event) => {
        setNewTodoValue(event.target.value);
    };

    return(
        <form onSubmit={onSubmit}>
            <div className="divTrash">
                <button type="button" onClick={onCancel} className="btntrash">
                    <BsTrashFill className="IconTrash" />
                </button>
            </div>
            <leable>Escribe tu nuevo TODO</leable>
            <textarea placeholder="Escribe el TODO" value={newTodoValue} onChange={onChange} />
            <div className="TodoBotones">
                <button
                    type="button"
                    onClick={onCancel}
                    className="TodoCancel">
                    Cancelar
                </button>
                <button
                    type="submit" 
                    className="TodoInsert">
                    Insertar
                </button>
            </div>
        </form>
    );
    
}

export{TodoForm}