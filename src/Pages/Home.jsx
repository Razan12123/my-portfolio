import AboutMe from "../Components/AboutMe"
import Box from "../Components/Box"
import { Contact } from "../Components/Contact"
import Education from "../Components/Education"
import Hero from "../Components/Hero"
import Projects from "../Components/Projects"

const Home = ({mode}) => {
  const goToContact = () => {
  const section = document.getElementById("Contact");
console.log(section);

  section.scrollIntoView({
    behavior: "smooth"
  });
};
  return (
    <div>
      <Hero mode={mode} para="Agency-quality Webflow websites with the personal touch of a freelancer."/>
       <section id="About me"><AboutMe title="About Me" subTitle="Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh lectus netus in. Aliquet donec morbi convallis pretium. Turpis tempus pharetra"/></section>
       <section id="Education"><Education subTitle="Education and Experience" title="Education and Experience" /></section> 
       <Box  title="Try me out, risk free!" para="If you’re not happy with the design after the first draft,
I’ll refund your deposit, no questions asked" btn="Contact" goToContact={goToContact} />
       <section id="Projects"><Projects para="Portfolio" title="My Creative Works Latest " span="Projects" btn="View Github "/></section>
        <section  id="Contact"><Contact para="Contact" title="Let’s Discuss Your " span="Project" /></section>
    </div>
  )
}

export default Home