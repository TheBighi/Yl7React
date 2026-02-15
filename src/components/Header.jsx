import { useContext } from 'react';
import { ThemeContext } from './ThemeContext.jsx';

const Header = (props) => {
    const { toggleMode } = useContext(ThemeContext);

    return (
        <header>
            <h1>Demo Website</h1>
            <button onClick={toggleMode}>Toggle Theme</button>
        </header>
    )
}

export default Header;