
import React from "react";
import WebDevPic from "../assets/webDevPic.jpg";
function Home() {
  return(
  <div><h1>Home Page</h1>

   <div className="card">
            <img className= "pic" src={WebDevPic} alt="Web dev pic" />
            <h2>Web Development</h2>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo voluptates, accusamus iste provident magnam aliquam nihil ipsa omnis reprehenderit labore quae iure ex molestias mollitia reiciendis sit quas rerum architecto!</p>
          </div>

          <div className="card">
            <img className= "pic" src={WebDevPic} alt="Web dev pic" />
            <h2>Digital Marketing</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim provident quidem sunt, nesciunt commodi quaerat optio modi excepturi eos! Eius sint magnam officiis repellendus cum esse blanditiis ea ipsam? Error.</p>
          </div>

          <div className="card">
            <img className= "pic" src={WebDevPic} alt="Web dev pic" />
            <h2>Social Media Manager</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus amet, praesentium corporis modi alias ipsa, laboriosam consequatur ut quod minima placeat a enim fugit consequuntur explicabo accusantium, autem nihil esse!</p>
          </div>

          <div className="card">
            <img className= "pic" src={WebDevPic} alt="Web dev pic" />
            <h2>Search Engine Optimization</h2>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illo eligendi quis qui fugit, iure repellendus totam voluptate ipsa nisi cumque, odio assumenda. Laboriosam sit eius deleniti magnam omnis consectetur veniam?</p>
          </div>

   </div>
  )
}

export default Home;