import { createContext, useState } from "react";
import AuthApi from "./AuthApi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
export const createAuthContext = createContext();
const AuthContext = ({ children }) => {
  let navigate = useNavigate();
  let [userData, setUserData] = useState(() => {
    return localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null;
  });
  let [loading, setLoading] = useState(false);
  async function authFunc(formData, check) {
    if (!formData.email || !formData.password) {
      toast.error("الرجاء ملء جميع الحقول");
      return;
    }
    setLoading(true);
    try {
      const data = await AuthApi.authentication(formData, check);
      setUserData(data);
      toast.success("تم تسجيل الدخول بنجاح");
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/homepage");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.error || "حدث خطأ ما");
    } finally {
      setLoading(false);
    }
  }
  return (
    <createAuthContext.Provider
      value={{ userData, authFunc, loading, setUserData }}>
      {children}
    </createAuthContext.Provider>
  );
};

export default AuthContext;
