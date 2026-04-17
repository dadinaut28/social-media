import { isTokenValid } from "./queries";

export async function checkToken(navigate) {
  const token = localStorage.getItem("dadinaut_social_media_auth_token");
  if (!token) {
    navigate("/login");
  } else {
    const tokenIsValid = await isTokenValid();

    if (!tokenIsValid) {
      navigate("/login");
    }
  }
}
