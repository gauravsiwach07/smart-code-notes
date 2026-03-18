
import React,{useEffect,useState} from "react";
import axios from "axios";
import CommitsChart from "./CommitsChart";

function Dashboard(){

 const [repos,setRepos] = useState([]);
 const [analytics,setAnalytics] = useState([]);

 useEffect(()=>{
   axios.get("http://localhost:5000/api/github/repos")
   .then(res=>setRepos(res.data));

   axios.get("http://localhost:5000/api/analytics/commits")
   .then(res=>setAnalytics(res.data));
 },[]);

 return(
  <div>

   <h2>Your Repositories</h2>

   {repos.map(repo=>(
    <div key={repo.id}>
      <h3>{repo.name}</h3>
      <p>{repo.description}</p>
    </div>
   ))}

   <CommitsChart data={analytics}/>

  </div>
 );
}

export default Dashboard;
