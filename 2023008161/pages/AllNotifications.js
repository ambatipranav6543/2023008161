import { useState,useEffect }
from "react";

import axios from "axios";

import {
 Container,
 FormControl,
 Select,
 MenuItem
}
from "@mui/material";

import NotificationCard
from "../components/NotificationCard";

export default function AllNotifications(){

 const [notifications,setNotifications]
 = useState([]);

 const [filter,setFilter]
 = useState("");

 useEffect(()=>{

  axios.get(
   "http://4.224.186.213/evaluation-service/notifications"
  )
  .then((response)=>{

   setNotifications(
    response.data.notifications
   );

  });

 },[]);

 const filteredNotifications =
 filter === ""
 ? notifications
 : notifications.filter(
   item =>
   item.Type === filter
 );

 return(

  <Container>

   <h2>
    All Notifications
   </h2>

   <FormControl fullWidth>

    <Select
     value={filter}
     onChange={(e)=>
      setFilter(e.target.value)
     }
    >

     <MenuItem value="">
      All
     </MenuItem>

     <MenuItem value="Placement">
      Placement
     </MenuItem>

     <MenuItem value="Result">
      Result
     </MenuItem>

     <MenuItem value="Event">
      Event
     </MenuItem>

    </Select>

   </FormControl>

   {filteredNotifications.map(item=>(

    <NotificationCard
     key={item.ID}
     notification={item}
     viewed={false}
    />

   ))}

  </Container>

 );

}