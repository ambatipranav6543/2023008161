const axios = require("axios");

const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbWJhdGlwcmFuYXYuMTIzQGdtYWlsLmNvbSIsImV4cCI6MTc4MDgxNDEyNCwiaWF0IjoxNzgwODEzMjI0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiODFiYjk3YTQtNmUyMy00YjYwLWE0MDAtYzAxZTNmY2UxNDY3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYW1iYXRpIGdhbmdhIHNpdmEgc2FpIHByYW5hdiIsInN1YiI6ImNjMDMxMTEyLTQ1OWEtNDEwNy04NDFlLWQxMDdmZTQ4ZmEwMSJ9LCJlbWFpbCI6ImFtYmF0aXByYW5hdi4xMjNAZ21haWwuY29tIiwibmFtZSI6ImFtYmF0aSBnYW5nYSBzaXZhIHNhaSBwcmFuYXYiLCJyb2xsTm8iOiIyMDIzMDA4MTYxIiwiYWNjZXNzQ29kZSI6IndnS3RnWiIsImNsaWVudElEIjoiY2MwMzExMTItNDU5YS00MTA3LTg0MWUtZDEwN2ZlNDhmYTAxIiwiY2xpZW50U2VjcmV0IjoiemNmd1lzaEJDRnNSYmRGaCJ9.ThVJbjj108ESUfmix2yjdnEHAC1ll4n023ow4oJz2GA';

async function fetchNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`
        },
        params: {
          limit: 10
        }
      }
    );

    console.log(response.data);
  } catch (error) {
    console.log(
      error.response ? error.response.data : error.message
    );
  }
}

fetchNotifications();