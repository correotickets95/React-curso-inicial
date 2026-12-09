import './TodoItem.css';
import { AiOutlineCheckCircle } from "react-icons/ai";
import { AiOutlineCloseCircle } from "react-icons/ai";

function TodoItem(props){
  return(
    <li className='TodoItem'>
      <spam 
        className={`Icon Icon-check ${props.completed && "Icon-check--active"}`}
        onClick={props.onComplete}>
          <h1><AiOutlineCheckCircle /></h1>
      </spam>
      <p className={`TodoItem-p ${props.completed && "TodoItem-p--complete"}`}>{props.text}</p>
      <spam 
        className={`Icon Icon-delete`}
        onClick={props.onDelete}
      >
        <h1><AiOutlineCloseCircle /></h1>
        </spam>
    </li>
  );
}
  export {TodoItem};