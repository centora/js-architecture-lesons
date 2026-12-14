import { useState } from "react";
import { useTranslate } from "../../translateContext";

interface ITodoForm {
    onAddTodo: (text:string) => void
}

const TodoForm = ({onAddTodo}: ITodoForm) => {
    const {translations: {add, todo_input_placeholder}} = useTranslate();
    const [inputValue, setInputValue] = useState<string>('');

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!inputValue.trim()) return;

        onAddTodo(inputValue);
        setInputValue('');
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value)
    }

    return(
        <form className="todo-form" onSubmit={handleSubmit}>
            <input 
                className="todo-input" 
                type="text" 
                placeholder={todo_input_placeholder}
                onChange={handleChange}
                value={inputValue}
            />
            <button 
                type="submit"
                disabled={!inputValue.trim()}
                >{add}</button>
        </form>
    )
}

export default TodoForm;