import api from "./axios";

export const loginApi = (loginData) => {
  return api.post("/users/login", loginData);
};
