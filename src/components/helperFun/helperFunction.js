import axios from "axios";

export const getUser = () => {
  return axios
    .get("https://647b76dad2e5b6101db15447.mockapi.io/users")
    .then((res) => res.data);
};
