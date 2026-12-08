import { useTranslate } from "../../translateContext"

const Header = () => {
    const {lang, toggleLang} = useTranslate();
    return (
        <header className="header" style={{
            position: 'relative',
            height: '50px'
        }}>
            <button 
                onClick={toggleLang}
                style={{
                    position: 'absolute', 
                    top: '50%', 
                    right: '20px', 
                    marginTop: '-30px',
                    cursor: 'pointer'
                }}
            >
                {lang}
            </button>
        </header>
    )
}

export default Header;