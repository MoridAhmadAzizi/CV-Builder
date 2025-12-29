import { Routes , Route } from "react-router"
import Home from '../home/pages/Home'
import Editing from "../dashborad/Editing"
import About from '../about/about'
import MoreProjects from '../projects/MoreProjects'
function MyRoutes() {
  return (
        <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/editing" element={<Editing />}></Route>
            <Route path="/about" element={<About />}/>
            <Route path="/moreprojects" element={<MoreProjects />}/>
        </Routes>
  )
}

export default MyRoutes
