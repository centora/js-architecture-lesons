import { useMemo } from "react";
import { useFetch } from "../../hooks/useFetch";
interface ITodosResponse {
    todos: ITodoLoaded[];
}
interface ITodoLoaded {
    id: number;
    todo: string;
    completed: boolean;
    userId: number;
}

const options = {
    headers: {
        Accept: 'application/json'
    }
};

const LoadedTodos = () => {
    const [data, loading, error]  = useFetch<ITodosResponse>({
        url: 'https://dummyjson.com/todos', options
    });


    if(loading) {
        return <p>Loading...</p>
    }

    if(error) {
        return <p style={{color: 'red'}}>{error.message}</p>
    }

    return (
        <ul>
            {
                data?.todos?.map(todo => (
                    <li key={todo.id}>{todo.todo}</li>
                )) 
            }
        </ul>
    )
}

export default LoadedTodos;

//https://dummyjson.com/todos