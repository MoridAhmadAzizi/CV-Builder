import Cards from "../components/Cards"
import About from "../components/About"
import MoreInfo from "../components/MoreInfo"
import Build from "../components/Build"
import Opinons from "../components/Opinons"
import Header from "../../shared/components/Header"
import Footer from "../../shared/components/Footer"
function Main() {
    return (
        <main className="container">
            <Header />
            <About />
            <Cards />
            <MoreInfo />
            <Opinons />
            <Build />
            <Footer />
        </main>
    )
}
export default Main
