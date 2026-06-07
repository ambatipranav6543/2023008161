const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());

const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbWJhdGlwcmFuYXYuMTIzQGdtYWlsLmNvbSIsImV4cCI6MTc4MDgxNjkwOCwiaWF0IjoxNzgwODE2MDA4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiOWRmZDEwZTctMWY3NS00NzZkLTkwZWEtNTYzYmNjMTMxY2FlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYW1iYXRpIGdhbmdhIHNpdmEgc2FpIHByYW5hdiIsInN1YiI6ImNjMDMxMTEyLTQ1OWEtNDEwNy04NDFlLWQxMDdmZTQ4ZmEwMSJ9LCJlbWFpbCI6ImFtYmF0aXByYW5hdi4xMjNAZ21haWwuY29tIiwibmFtZSI6ImFtYmF0aSBnYW5nYSBzaXZhIHNhaSBwcmFuYXYiLCJyb2xsTm8iOiIyMDIzMDA4MTYxIiwiYWNjZXNzQ29kZSI6IndnS3RnWiIsImNsaWVudElEIjoiY2MwMzExMTItNDU5YS00MTA3LTg0MWUtZDEwN2ZlNDhmYTAxIiwiY2xpZW50U2VjcmV0IjoiemNmd1lzaEJDRnNSYmRGaCJ9.vKTcnOcTb1lXoYH_n5o6IaM8Tlw9yot8y73UMsNECnU';
app.get("/notifications", async (req, res) => {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`
        },
        params: req.query
      }
    );

    res.json(response.data);
  }catch (error) {
  console.log("FULL ERROR:");
  console.log(error.response?.data || error.message);

  res.status(500).json({
    error: error.response?.data || error.message
  });
}
});

app.listen(5000, () => {
  console.log("Proxy running on port 5000");
});