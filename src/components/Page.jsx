import Header from './Header.jsx'
import { useState } from 'react';

const Page = () => {
    const[mode, setMode] = useState('dark')

    const changeModeHandler = () => {
        if (mode == "dark"){
            setMode("light")
        }
        else {
            setMode("dark")
        }
    }

    return (
        <div id='app' className={mode}>
            <Header changeMode={changeModeHandler}/>
            <article>
                <h2>React Course</h2>
                <p>
                    A course that teaches you React.
                </p>
            </article>
        </div>
    )
}

export default Page;