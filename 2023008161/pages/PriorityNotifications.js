import { useState,useEffect }
from "react";

import axios from "axios";

import {
 Container
}
from "@mui/material";

import NotificationCard
from "../components/NotificationCard";

const priority = {

 Placement:3,
 Result:2,
 Event:1

};

export default function PriorityNotifications(){

 const [notifications,
 setNotifications]
 = useState([]);

 useEffect(()=>{

  axios.get(
   "http://4.224.186.213/evaluation-service/notifications"
  )
  .then((response)=>{

   const sorted =
   response.data.notifications

   .sort((a,b)=>{

    return (
      priority[b.Type]
      -
      priority[a.Type]
    );

   })

   .slice(0,10);

   setNotifications(sorted);

  });

 },[]);

 return(

  <Container>

   <h2>
    Top 10 Priority Notifications
   </h2>

   {notifications.map(item=>(

    <NotificationCard
     key={item.ID}
     notification={item}
     viewed={false}
    />

   ))}

  </Container>

 );

}