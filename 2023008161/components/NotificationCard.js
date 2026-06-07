import {
 Card,
 CardContent,
 Typography,
 Chip
}
from "@mui/material";

export default function NotificationCard({
 notification,
 viewed
}) {

 return (

  <Card
   sx={{
    mb:2,
    backgroundColor:
      viewed
      ? "#eeeeee"
      : "#ffffff"
   }}
  >

   <CardContent>

    <Typography variant="h6">
      {notification.Message}
    </Typography>

    <Chip
      label={notification.Type}
    />

    <Typography mt={1}>
      {notification.Timestamp}
    </Typography>

   </CardContent>

  </Card>

 );

}