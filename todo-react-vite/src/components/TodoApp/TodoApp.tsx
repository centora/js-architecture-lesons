import { useState, type ChangeEvent } from 'react';
import type { ITodo } from '../TodoItem/ITodoItem';

import TodoForm from '../TodoForm/TododForm';
import TodoList from '../TodoList/TodoList';
import Footer from '../Footer/Footer';

import { useTheme } from '../../themeContext';

import './TodoApp.css';
import { ACTIVE, COMPLETED, ALL } from '../../constants';
import LoadedTodos from '../LoadedTodos/LoadedTodos';
// import TodoStudy from '../TodoStudy/TodoStudy';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useWindowSize } from '../../hooks/useWindowSize';
import { useDebounce } from '../../hooks/useDebounce';

type IFilter = ALL | ACTIVE | COMPLETED;

const TodoApp = () => {
    const [todos, setTodos] = useLocalStorage('todos', [] );
    const [filter, setFilter] = useState<IFilter>(ALL);
    const {width, height} = useWindowSize();
    const [searchTerm, setSearchTerm] = useState<string>('');
    const debouncedSearchTerm = useDebounce(searchTerm, 700);
    const {theme} = useTheme();


    const onAddTodo = (text: string) => {
        const newTodo: ITodo = {
            id: Date.now().toString(16),
            text,
            completed: false
        }

        setTodos([...todos, newTodo]);
    }

    //https://dummyjson.com/products

    const onToggleTodo = (id: number | string) => {
        const updatedTodos = todos.map(todo => {
            if(todo.id === id) {
                return {
                    ...todo,
                    completed: !todo.completed
                }
            }    
            return todo;
        })
        setTodos(updatedTodos);
    }

    const onDeleteTodo = (id: number | string) => {
        const updatedTodos = todos.filter(t => t.id !== id);
        setTodos(updatedTodos)
    }


    const onFilter = (filter: IFilter) => {
        setFilter(filter);
    }


    let filteredTodos = todos;

    if(filter === ACTIVE) {
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    if(filter === COMPLETED) {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    if(debouncedSearchTerm) {
        filteredTodos = filteredTodos.filter(todo => todo.text.toLowerCase().includes(debouncedSearchTerm.toLowerCase()))
    }

    const changeSearchTerm = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    }
    return (
        <>
            <h2>Todo List {theme}</h2>

            <div><strong>Width: {width}, Height: {height}</strong></div>
            <TodoForm onAddTodo={onAddTodo} />
            <div>
                <input 
                    value={searchTerm}
                    placeholder="Search todos ..." 
                    onChange={changeSearchTerm}
                     />
                <div>Immediate: {searchTerm}</div>
                <div>Debounced: {debouncedSearchTerm}</div>
            </div>
            <hr />
            <TodoList 
                todos={filteredTodos} 
                onToggleTodo={onToggleTodo}
                onDeleteTodo={onDeleteTodo}
            />
            <Footer 
                activeTodosNumber={filteredTodos.length} 
                onFilter={onFilter}
                activeFilter={filter}
            />

            {/* <LoadedTodos/> */}
        </>
    )
}

export default TodoApp;