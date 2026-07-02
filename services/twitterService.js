const axios = require("axios");
require("dotenv").config();

/**
 * Exchange the authorization code for an access token.
 * @param {string} code - OAuth authorization code from X callback
 * @param {string} codeVerifier - PKCE code verifier stored before redirect
 * @returns {Promise<Object>} Token response from X
 */
async function exchangeCodeForToken(code, codeVerifier) {
  try {
    const params = new URLSearchParams();

    params.append("grant_type", "authorization_code");
    params.append("client_id", process.env.TWITTER_CLIENT_ID);
    params.append("redirect_uri", process.env.TWITTER_REDIRECT_URI);
    params.append("code", code);
    params.append("code_verifier", codeVerifier);

    const response = await axios.post(
      "https://api.twitter.com/2/oauth2/token",
      params.toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        auth: {
          username: process.env.TWITTER_CLIENT_ID,
          password: process.env.TWITTER_CLIENT_SECRET,
        },
      }
    );

    return response.data;

  } catch (error) {
    console.error(
      "Twitter Token Exchange Error:",
      error.response?.data || error.message
    );
    throw error;
  }
}

/**
 * Fetch the authenticated user's profile from X.
 * @param {string} accessToken
 * @returns {Promise<Object>}
 */
async function getTwitterProfile(accessToken) {
  try {
    const response = await axios.get(
      "https://api.twitter.com/2/users/me",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    return response.data;

  } catch (error) {
    console.error(
      "Twitter Profile Error:",
      error.response?.data || error.message
    );
    throw error;
  }
}

module.exports = {
  exchangeCodeForToken,
  getTwitterProfile,
};