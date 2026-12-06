import React from "react";
import Card from "./components/Card";
import User from "./components/User";

const App = () => {
  const jobs = [
    {
      company: "Amazon",
      logo: "https://m.media-amazon.com/images/I/51HCHFclmmL.jpg",
      posted: "3 days ago",
      title: "Frontend Developer",
      jobType: "Part-Time",
      level: "Senior Level",
      salary: "$120/hr",
      location: "Mumbai, India",
    },
    {
      company: "Google",
      logo: "https://images.seeklogo.com/logo-png/27/2/google-logo-png_seeklogo-273191.png",
      posted: "2 days ago",
      title: "React Developer",
      jobType: "Full-Time",
      level: "Mid Level",
      salary: "$100/hr",
      location: "Pune, India",
    },
    {
      company: "Microsoft",
      logo: "https://static.vecteezy.com/system/resources/thumbnails/027/127/592/small_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
      posted: "1 day ago",
      title: "UI/UX Designer",
      jobType: "Full-Time",
      level: "Senior Level",
      salary: "$90/hr",
      location: "Bangalore, India",
    },
    {
      company: "Netflix",
      logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Netflix_icon.svg/3840px-Netflix_icon.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
      posted: "5 days ago",
      title: "Backend Developer",
      jobType: "Remote",
      level: "Senior Level",
      salary: "$110/hr",
      location: "Delhi, India",
    },
    {
      company: "Adobe",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Adobe-Logo-2020-present.png",
      posted: "4 days ago",
      title: "Web Developer",
      jobType: "Full-Time",
      level: "Junior Level",
      salary: "$70/hr",
      location: "Hyderabad, India",
    },
    {
      company: "Meta",
      logo: "https://img.icons8.com/3d-fluency/1200/meta.jpg",
      posted: "2 days ago",
      title: "Software Engineer",
      jobType: "Part-Time",
      level: "Mid Level",
      salary: "$95/hr",
      location: "Mumbai, India",
    },
    {
      company: "Apple",
      logo: "https://1000logos.net/wp-content/uploads/2017/02/Apple-Logo-500x281.png",
      posted: "6 days ago",
      title: "iOS Developer",
      jobType: "Full-Time",
      level: "Senior Level",
      salary: "$130/hr",
      location: "Bangalore, India",
    },
    {
      company: "Spotify",
      logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Spotify_App_Logo.svg/960px-Spotify_App_Logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
      posted: "1 day ago",
      title: "Product Designer",
      jobType: "Remote",
      level: "Mid Level",
      salary: "$85/hr",
      location: "Pune, India",
    },
    {
      company: "Tesla",
      logo: "https://logomakerr.ai/blog/wp-content/uploads/2022/10/tesla-logo.jpg",
      posted: "3 days ago",
      title: "Full Stack Developer",
      jobType: "Full-Time",
      level: "Senior Level",
      salary: "$115/hr",
      location: "Chennai, India",
    },
    {
      company: "IBM",
      logo: "https://kwx34f0sv48hjozz.public.blob.vercel-storage.com/social-banner/ibm.com/b6d57351a76a90de4671e1e7c4da6866.png",
      posted: "7 days ago",
      title: "PHP Developer",
      jobType: "Part-Time",
      level: "Junior Level",
      salary: "$65/hr",
      location: "Nashik, India",
    },
  ];
  return (
    <div className="parent">
      {jobs.map((e, idx) => {
        return (
          <div key={idx}>
            <Card
              company={e.company}
              logo={e.logo}
              posted={e.posted}
              title={e.title}
              jobType={e.jobType}
              level={e.level}
              salary={e.salary}
              location={e.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
