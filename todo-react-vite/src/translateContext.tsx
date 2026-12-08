import { createContext, useContext, useState } from 'react';
import { en_translations } from './components/translations/en_translations';
import { uk_translations } from './components/translations/uk_translations';
const TranslateContext = createContext(null);

export const TranslateProvider = ({children}) => {
    const [lang, setLang] = useState('en');
    const toggleLang = () => {
        setLang(prev => prev === 'en' ? 'uk' : 'en');
    }

    const translations = lang === 'en' ? en_translations : uk_translations;

    const value = {
        lang, 
        toggleLang,
        ...translations
    };


    return(
        <TranslateContext.Provider value={value}>{children}</TranslateContext.Provider>
    )
}

export const useTranslate = () => {
    const context = useContext(TranslateContext);
    if(!context) {
        throw new Error('You need to useTranslation inside TranslateProvider');
    }
    return context;
}