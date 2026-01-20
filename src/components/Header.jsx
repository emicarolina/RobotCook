import robotLogo from "../assets/images/robot.png";

export default function Header() {
  return (
    <header>
      <img src={robotLogo} />
      <h1>RobotCook</h1>
    </header>
  );
}
