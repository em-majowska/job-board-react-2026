import Title from "./Title";

function Header(props) {
  return (
    <header>
      <Title name={props.name} />
    </header>
  );
}

export default Header;
