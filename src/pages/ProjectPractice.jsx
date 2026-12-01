
import { ResponsiveNavbar } from "../components/HomeComponents/ResponsiveNavbar"
import AnimatedCircle from "../components/animatedCircle/AnimatedCircle"
import AnimatedCard from "../components/leariningProject/AnimatedCard"

import AnimatedSignature from "../components/leariningProject/AnimatedSignature"
import AnimatedText from "../components/leariningProject/AnimatedText"
import Navbar2 from "../components/leariningProject/Navbar2"
import GradientPyramid from "../components/pyramid/GradientPyramid"
import Demo from "../demoTest/Demo";
import ShowCase from "../components/reusableComponent/ShowCase";
import FeatureCards from "../components/FeatureCards";
const ProjectPractice = () => {
  return (
    <div className="mt-15 p-4 mb-20 ">

      <FeatureCards  />
      <ShowCase />
      <Navbar2 />

      <AnimatedText />
      <AnimatedSignature />
      <AnimatedCircle />
      <AnimatedCard />
      <GradientPyramid />

      <ResponsiveNavbar />
      <Demo />

    </div>
  )
}

export default ProjectPractice