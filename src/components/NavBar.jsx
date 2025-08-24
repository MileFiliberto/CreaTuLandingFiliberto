import CartWidget from './CartWidget'
import logo from '../assets/logo.png' 

function NavBar() {
    return (
    <nav style={styles.nav}>
        <div style={styles.logo}>
        <img src={logo} alt="Logo Tienda" style={{ height: "40px" }} />
        </div>
        <ul style={styles.links}>
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Productos</a></li>
        <li><a href="#">Contacto</a></li>
        </ul>
        <CartWidget />
    </nav>
    )
}

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#282c34",
        color: "white"
    },
    logo: {
        fontSize: "1.5rem",
        fontWeight: "bold"
    },
    links: {
        display: "flex",
        listStyle: "none",
        gap: "1.5rem"
    }
}

export default NavBar
