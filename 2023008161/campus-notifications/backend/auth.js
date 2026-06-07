const axios = require("axios");

async function getToken() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/auth",
      {
        email: "ambatipranav.123@gmail.com",
  name: "Ambati Ganga Siva Sai Pranav",
  rollNo: "2023008161",
  accessCode: "wgKtgZ",
  clientID: "cc031112-459a-4107-841e-d107fe48fa01",
  clientSecret: "zcfwYshBCFsRbdFh"

      }
    );

    console.log(response.data);
  } catch (error) {
    console.log(
      error.response ? error.response.data : error.message
    );
  }
}

getToken();