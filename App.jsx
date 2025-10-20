import React from 'react'
import './App.css'
import myImage from "./assets/html.png"
import myImage1 from "./assets/121.png"
import myImage2 from "./assets/122.png"
import myImage3 from "./assets/123.png"
import myImage4 from "./assets/124.png"
import myImage5 from "./assets/125.png"


const App = () => {
  return (
    <div>
      <div className='upper'>
        <div>
          <h3 className='fit'>Learning Flex</h3>
        <p className='on'>Smart Learning Software</p>
        </div>
        <p className='one'>Home</p>
        <p className='one'>Courses</p>
        <p className='one'>About</p>
      <p className='one'>Services</p>
        <p className='one'>Blog</p>
        <p className='one'>Contact</p>
        <button className='two'>Login</button>
      
      </div>
      <div>
        <center><h2><br/>Featured Courses</h2></center>
        <div className='sp'> <div className='co'>
          <img src={myImage}/> 
          <h3>Web Developement</h3>
          <p>Read responsive and interative websites using HTML,CSS and JavaScript.Great for beginners who want to enter the tech world.</p>
          <button className='but'>Read more</button>
        </div>
         <div className='co'>
          <img src={myImage1}/>
          <h3>Full Stack Development</h3>
          <p>Learn both Frontend(HTML, CSS, React) and Backend(Nodejs, Express, MongoDB) to create complete Web applications.</p>
          <button className='but'>Read more</button>
        </div>
         <div className='co'>
          <img src={myImage2}/>
          <h3>UI/UX Design</h3>
          <p>Design a intutive User interfaca and experinces. Covers wireframing, prototyping, user research and tols like Figma</p>
          <button className='but'>Read more</button>
        </div>
        </div>
       
  <div className='sp'>
           <div className='co'>
            <img src={myImage3}/>
          <h3>Python Programming</h3>
          <p>Learn Pythin from scratch - great for beginners automaiton tasks ,data handling and backend development.</p>
          <button className='but'>Read more</button>
        </div>
         <div className='co'>
          <img src={myImage4}/>
          <h3>React JS</h3>
          <p>Master component based web development using React ideal for building fast modern user interfaces. </p>
          <button className='but'>Read more</button>
        </div>
         <div className='co'>
          <img src={myImage5}/>
          <h3>Digital Marketing</h3>
          <p>Understand SEO, content creation, analytics and ad strategies to promote brands and grow audience online.</p>
          <button className='but'>Read more</button>
        </div>
  </div>
       <div><center><button className='ex'>Explore More</button></center></div>
      </div>
      <div className='hq'>
        <h2>Have Questions</h2>
       <div className='fn'>
         <form className='fr'>First Name</form>
        <form className='fr'>Second Name</form>
       </div>
       <div className='pn'>
         <form className='fr'>Phone Number</form>
        <form className='fr'>Courses</form>
       </div>
        <form className='fr'>Email</form>
        <form className='fr'>Phone Number</form>

      </div>
      <div><center><button className='ex'>Send Equity</button></center></div>
      <div className='last'>
        <p> </p>
      </div>
    </div>
  )
}

export default App