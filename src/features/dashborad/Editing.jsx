
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../shared/styles/style.css";
import Fieldset from './components/Fieldset'
import Header from "../shared/components/Header";
import Footer from "../shared/components/Footer";

function Editing() {

    return (
        <>
            <Header />
            <div className="layout">

                <main className="edit-content">
                    <section className='build-up'>
                       
                        <Fieldset />
                    </section>
                </main>
            </div>
            <Footer />
        </>
    );
};

export default Editing;
