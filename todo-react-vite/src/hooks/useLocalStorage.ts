import {useState, useEffect} from 'react';


export const useLocalStorage = (key, initValue) => {
    const [item, setItem] = useState(() => {
        try{
            const lsValue = window.localStorage.getItem(key);
            return lsValue ? JSON.parse(lsValue) : initValue;
        } catch(error) {
            console.error(error);
            return initValue;
        }
    });

    useEffect(() => {
        try{
            window.localStorage.setItem(key, JSON.stringify(item));
        } catch(error) {
            console.error(error);
        }
    }, [item, key]);


    return [item, setItem];
}