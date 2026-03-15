import scss from "./Footer.module.scss";
const Footer = () => {
  return (
    <footer id={scss.Footer}>
      <div className="container">
        <div className={scss.Footer}>
          <h1>footer</h1>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
