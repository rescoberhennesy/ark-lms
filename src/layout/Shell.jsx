import NavBar from "../sections/NavBar";
import HeroBlock from "../sections/HeroBlock";
import FooterBar from "../sections/FooterBar";

function Shell() {
  return (
    <div className="app-root">
      <NavBar />
      <HeroBlock />
      <FooterBar />
    </div>
  );
}

export default Shell;