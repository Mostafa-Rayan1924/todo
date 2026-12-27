import api from "../constants/api";
export default {
  authentication: async (formData, check) => {
    const res = await api.post(
      `/auth/${check ? "login" : "register"}`,
      formData,
    );
    if (res.status === 200 || res.status === 201) {
      return res.data;
    }
  },
};
