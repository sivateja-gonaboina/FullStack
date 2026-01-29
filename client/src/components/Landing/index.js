import {useEffect,useState} from "react";
import axios from "axios";
import "./index.css";


const API = "https://admin-dashboard-api-ma4f.onrender.com";

function Landing(){

    const [email,setEmail] = useState("");

    const [contact,setContact] = useState({
        fullName:"",
        email:"",
        mobile:"",
        city:""
    });

    const [clients,setClients] = useState([]);

    const [projects,setProjects] = useState([]);

    useEffect(()=>{
        fetchProjects();
        fetchClients();
    },[]);


    const fetchProjects = async ()=>{
        try{
            const res = await axios.get(`${API}/projects`);
            setProjects(res.data);
        }catch(err){
            console.log(err);
        }
    };

    const fetchClients = async ()=>{
        try{
            const res = await axios.get(`${API}/clients`);
            setClients(res.data);
        }catch(err){
            console.log(err);
        }
    };

    const handleContactChange = (e)=>{
        setContact({...contact,[e.target.name]:e.target.value});
    };

    const submitContact = async ()=>{
        try{
            await axios.post( `${API}/contacts`,contact);

            alert("Submitted Successfully ✅");

            setContact({
                fullName:"",
                email:"",
                mobile:"",
                city:""
            });

        }catch(err){
            console.log(err);
        }
    };

    const subscribe = async ()=>{
        try{
            await axios.post(`${API}/subscribers`,{email});

            alert("Subscribed Successfully 🚀");

            setEmail("");

        }catch(err){
            console.log(err);
        }
    };

    return(
        <div className="landing">

            <h1 className="hero">
                Welcome to Our Company
            </h1>

            <div className="heroSection">

                <div className="heroOverlay">

                    <div className="heroText">
                        <h1>Consultation, Design & Marketing</h1>
                        <p>We help businesses grow with modern solutions.</p>
                    </div>


                    {/* FLOATING FORM */}
                    <div className="heroForm">

                        <h3>Get a Free Consultation</h3>

                        <input
                            name="fullName"
                            placeholder="Full Name"
                            value={contact.fullName}
                            onChange={handleContactChange}
                        />

                        <input
                            name="email"
                            placeholder="Email Address"
                            value={contact.email}
                            onChange={handleContactChange}
                        />

                        <input
                            name="mobile"
                            placeholder="Mobile Number"
                            value={contact.mobile}
                            onChange={handleContactChange}
                        />

                        <input
                            name="city"
                            placeholder="City"
                            value={contact.city}
                            onChange={handleContactChange}
                        />

                        <button onClick={submitContact}>
                            Get Quick Quote
                        </button>

                    </div>

                </div>

            </div>


            <h2 className="sectionTitle">Why Choose Us?</h2>

            <div className="whyGrid">

                <div className="whyCard">
                    <h3>Potential ROI</h3>
                    <p>We focus on delivering maximum return for our clients.</p>
                </div>

                <div className="whyCard">
                    <h3>Modern Design</h3>
                    <p>Clean, scalable and future-ready solutions.</p>
                </div>

                <div className="whyCard">
                    <h3>Powerful Marketing</h3>
                    <p>Helping your brand stand out in competitive markets.</p>
                </div>

            </div>


            <h2 className="sectionTitle">About Us</h2>

            <div className="aboutBox">
                <p>
                    We are committed to delivering high-quality solutions that help 
                    businesses scale faster. Our team combines strategy, design, and 
                    technology to create impactful results.
                </p>

                <button className="learnBtn">
                    Learn More
                </button>
            </div>


        {/* <div className="projectSection"> */}

            <h2 className="sectionTitle">Our Projects</h2>

            <p className="sectionSubtitle">
                We know what buyers are looking for and suggest projects that bring
                maximum value and long-term growth.
            </p>

            <div className="projectsGrid">

                        {projects.map((p)=>(
                            <div key={p._id} className="projectCard">

                                <img src={p.image} alt="project"/>

                                <div className="projectContent">

                                    <h3>{p.name}</h3>

                                    <p>{p.description}</p>

                                    <button className="readBtn">
                                        READ MORE
                                    </button>

                                </div>

                            </div>
                        ))}

            </div>

        {/* </div> */}


            <h2 className="sectionTitle">Happy Clients</h2>

            <div className="clientGrid">

                {clients.map((c)=>(
                    <div key={c._id} className="clientCard">

                        <img src={c.image} alt="client"/>

                        <p className="testimonial">
                            "{c.description}"
                        </p>

                        <h4>{c.name}</h4>

                        <span className="designation">
                            {c.designation}
                        </span>

                    </div>
                ))}

            </div>

        <h2 className="sectionTitle">Subscribe to our Newsletter</h2>

        <div className="newsletter">

            <input
                placeholder="Enter your email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
            />

            <button onClick={subscribe}>
                Subscribe
            </button>

        </div>

        </div>
    )
}

export default Landing;
