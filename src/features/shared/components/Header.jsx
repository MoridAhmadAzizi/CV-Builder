import { useNavigate } from "react-router"

function Header() {
  const naviagte = useNavigate('')
  return (
    <header>
      <div className="logo-container">
        <img src="logo.png" alt="" id="logo" />
      </div>
      <div className="links">
          <a href="" onClick={() =>{naviagte('/moreprojects')}}>Projects</a>
          <a href="" onClick={() =>{naviagte('/about')}}>About</a>
          <a href="" onClick={() =>{naviagte('/')}}>Home</a>
      </div>
        <a href="" onClick={() =>{naviagte('/editing')}} className="button">Dashborad</a>
    </header>
  )
}

export default Header
