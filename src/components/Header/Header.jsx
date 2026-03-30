import "../Header/Header.css";

function Header() {
  return (
    <header>
      <div className="headerContainer">
        <p className="headerGreeting">
          Sveiki atvyke i Top-Quality elektronine parduotuve
        </p>
        <h1>Atraskite nuostabius produktus jau šiandien</h1>
        <p className="headerDescription">
          Naršykite mūsų kruopščiai atrinktą elektronikos, mados ir kitų prekių
          kolekciją – visa tai puikiomis kainomis.
        </p>
      </div>
    </header>
  );
}

export default Header;
