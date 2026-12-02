import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BlogList from './components/BlogList';
import Footer from './components/Footer';

import './App.css';

function App() {
    return (
        <div>
            <Navbar name="BlogSpace" />

            <main>
                <Hero />
                <BlogList />
            </main>

            <Footer />
        </div>
    );
}

export default App;