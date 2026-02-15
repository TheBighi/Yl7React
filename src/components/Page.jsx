import Header from './Header.jsx'
import { useContext } from 'react';
import { ThemeContext, ThemeProvider } from './ThemeContext.jsx';

const PageContent = () => {
    const { mode } = useContext(ThemeContext);

    return (
        <div id='app' className={mode}>
            <Header />
            <article>
                <h2>React Course</h2>
                <p>A course that teaches you React.</p>
            </article>
        </div>
    );
};

const Page = () => (
    <ThemeProvider>
        <PageContent/>
    </ThemeProvider>
);

export default Page;