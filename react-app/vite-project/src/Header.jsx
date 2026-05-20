function Header () {
 return (
    <header>
        <h2>Ini Header</h2>
    </header>
 );
}
export default Header;


import Header from "./Header";
function App() {
    return(
        <div>
            <Header/>
            <p>Konten utama aplikasi</p>
        </div>
    );
}
export default App;
