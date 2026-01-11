import React from 'react'
import "./About.css"
import about_img from "../../assets/program_h.jpg";
import play_icon from "../../assets/play-icon.png";


const About = ({setstate}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt='' className='about-img' />
        <img src={play_icon} alt="" className='play-icon' onClick={()=>{
          setstate(true)}
        }/>
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leader Today</h2>
        <p>Embark on a transformative educational journey with out university's comprehensive education proograms. Our cuuting-edge curriculum is designed to empower students wwiuth the knowledge, skills, and experience neede to excel inthe dynamic filed of education.</p>
        <p>With a focus on innovation, hands-on learning, and personalized mentorship, ourt programs prepare aspiring educators to make a meaning impact in classrooms, schools, and communiuties.</p>
        <p>Whether you aspire to become a teacher, administrator, counselor, or educational leader, our diverse range of programs offers the perfect pathway to achieve ypur goals and unlock ypur full potential in shaping the future os education.</p>
      </div>
    </div>
  )
}

export default About
