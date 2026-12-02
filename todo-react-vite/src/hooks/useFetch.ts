import {useState, useEffect} from 'react';


type FetchParams = {
    url: string | null | undefined,
    options?: {
        headers?: Record<string, string>;
    }
}

export const useFetch = <T>({url, options}: FetchParams) => {
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const controller = new AbortController();
        const fetchData = async() => {
            setError(null);
            if(!checkUrl(url)) {
                console.log('No url');
                setLoading(false);
                return;
            }
            try{
                setLoading(true);
                const res = await fetch(url, {
                    ...options,
                    signal: controller.signal
                });

                if(!res.ok) {
                    throw new Error('Network response was not ok')
                }
                const data = await res.json();
                setData(data);

            } catch (err) {
                if (err instanceof Error) {
                    if(err.name !== 'AbortError'){
                        console.error(err.message);
                        setError(err)
                    }
                }
                
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }
        fetchData();

        return () => {
            controller.abort();
        }
    }, [url, options]);

    return [data, loading, error] as const;
}

function checkUrl(url: string | null | undefined): boolean {

    if(!url || typeof url !== 'string') {
        return false;
    }

    const urlReg = /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,63}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/;



    return urlReg.test(url);
}