import axios from "axios";

export async function handleRegister(data) {
  const res = axios.post(`http://46.202.130.51:5240/system/user/save`, data);
  return res;
}
