import { Toaster } from "react-hot-toast";
import { useTheme } from "./theme";

const ThemedToaster = () => {
  const { isDark } = useTheme();
  return (
    <Toaster
      position="top-center"
      reverseOrder={false}
      toastOptions={{
        style: isDark
          ? {
              background: "#1e293b",
              color: "#f1f5f9",
              border: "1px solid #334155",
            }
          : undefined,
      }}
    />
  );
};

export default ThemedToaster;
