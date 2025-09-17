import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const loginSchema = z.object({
  emailOrUsername: z
    .string()
    .min(1, "Email atau Username wajib diisi")
    .refine(
      (val) =>
        val.includes("@")
          ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
          : val.length >= 5,
      { message: "Gunakan email valid atau username minimal 5 karakter" }
    ),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export default function LoginForm({ onLoginSuccess }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = (data) => {
    onLoginSuccess(data);
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const user = storedUsers.find(
      (u) =>
        (u.email === data.emailOrUsername ||
          u.fullName === data.emailOrUsername) &&
        u.password === data.password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      onLoginSuccess(user); // 🔑 sukses login → ke dashboard
    } else {
      alert("Email/Username atau password salah!");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <input
        {...register("emailOrUsername")}
        placeholder="Email atau Username"
        className="border p-2 rounded"
      />
      {errors.emailOrUsername && (
        <p className="text-red-500 text-sm">{errors.emailOrUsername.message}</p>
      )}

      <input
        type="password"
        {...register("password")}
        placeholder="Password"
        className="border p-2 rounded"
      />
      {errors.password && (
        <p className="text-red-500 text-sm">{errors.password.message}</p>
      )}

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-700 text-white p-2 rounded"
      >
        Login
      </button>
    </form>
  );
}
