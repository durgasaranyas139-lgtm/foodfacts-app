import { NavLink } from "react-router-dom"

function NavBar({ savedCount }) {
  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "10px",
        borderBottom: "1px solid gray"
      }}
    >
      <NavLink to="/">
        Search
      </NavLink>

      <NavLink to="/saved">
        Saved Items ({savedCount})
      </NavLink>
    </nav>
  )
}

export default NavBar