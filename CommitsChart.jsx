
import React from "react";
import {Line} from "react-chartjs-2";

function CommitsChart({data}){

 const chartData={
   labels:data.map(d=>d.day),
   datasets:[{
     label:"Commits",
     data:data.map(d=>d.commits)
   }]
 };

 return(
  <div>
   <h2>Weekly Commits</h2>
   <Line data={chartData}/>
  </div>
 );
}

export default CommitsChart;
