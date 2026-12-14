import { ACTIVE, ALL, COMPLETED } from '../../constants';
import FilterButton from '../FilterButton/FilterButton';
import { useTheme } from '../../themeContext';
import { useTranslate } from '../../translateContext';

interface IFooter {
    activeTodosNumber: number;
    onFilter: (filter: string) => void;
    activeFilter: string;
}

const Footer = ({activeTodosNumber, onFilter, activeFilter}: IFooter) => {
    const {toggleTheme} = useTheme();
    const {translations: {all, 
        active, 
        completed, 
        change_theme,
        items_left}} = useTranslate();

    return(
        <footer className="todo-footer">
            <div>
                <button onClick={toggleTheme}>{change_theme}</button>
            </div>
            <div className="todo-count">
                {activeTodosNumber} {items_left}
            </div>
            <div className="todo-filter">
                <FilterButton 
                    filter='all'
                    text={all}
                    onFilter={onFilter}
                    isActive={activeFilter === ALL}
                />
                <FilterButton 
                    filter='active'
                    text={active}
                    onFilter={onFilter}
                    isActive={activeFilter === ACTIVE}
                />
                <FilterButton 
                    filter='completed'
                    text={completed}
                    onFilter={onFilter}
                    isActive={activeFilter === COMPLETED}
                />
            </div>
        </footer>
    )
}


export default Footer;