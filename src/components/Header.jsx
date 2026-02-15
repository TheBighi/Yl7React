const Header = (props) => {
    return (
        <header>
            <h1>Demo Website</h1>
            <button onClick={props.changeMode}>Toggle Theme</button>
        </header>
    )
}

export default Header;