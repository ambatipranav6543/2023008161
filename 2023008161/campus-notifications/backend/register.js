const axios = require("axios");

async function register() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/register",
      {
        email: "ambatipranav.123@gmail.com",
        name: "Ambati Ganga Siva Sai Pranav",
        mobileNo: "8790426543",
        githubUsername: "ambatipranav6543",
        rollNo: "2023008161",
        accessCode: "wgKtgZ"
      }
    );

    console.log(response.data);
  } catch (error) {
    console.log(
      error.response ? error.response.data : error.message
    );
  }
}

register();