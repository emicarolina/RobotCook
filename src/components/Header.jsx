import robotLogo from "../assets/images/robot.png";
import ShinyText from "./ShinyText";

export default function Header() {
  return (
    <header>
      <img src={robotLogo} />

      <ShinyText
        text="RobotCook"
        speed={2}
        delay={0}
        color="#000000"
        shineColor="#b4b4b4"
        spread={120}
        direction="left"
        yoyo={false}
        pauseOnHover={false}
        disabled={false}
      />
    </header>
  );
}
