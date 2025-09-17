import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const registerSchema = z
  .object({
    fullName: z
      .string()
      .min(3, "Nama minimal 3 karakter")
      .max(50, "Nama maksimal 50 karakter"),
    email: z
      .string()
      .min(1, "Email wajib diisi")
      .email("Gunakan format email valid"),
    password: z
      .string()
      .min(8, "Password minimal 8 karakter")
      .regex(/[A-Z]/, "Password harus mengandung huruf besar")
      .regex(/[0-9]/, "Password harus mengandung angka"),
    confirmPassword: z.string().min(1, "Konfirmasi password wajib diisi"),
    age: z
      .string()
      .refine((val) => !isNaN(Number(val)), { message: "Umur harus angka" })
      .transform((val) => Number(val))
      .refine((val) => val >= 18 && val <= 60, {
        message: "Umur minimal 18 dan maksimal 60 tahun",
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Konfirmasi password tidak sama",
  });

export default function RegisterForm({ onRegisterSuccess }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = (data) => {
    onRegisterSuccess(data); // 🔑 sukses register → ke login
    // Ambil users lama dari localStorage
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Cek apakah email sudah terpakai
    if (storedUsers.some((u) => u.email === data.email)) {
      alert("Email sudah terdaftar!");
      return;
    }

    const newUser = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
      age: data.age,
    };

    localStorage.setItem("users", JSON.stringify([...storedUsers, newUser]));

    alert("Registrasi berhasil! Silakan login.");
    onRegisterSuccess(); // 🔑 langsung ke halaman login
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <input
        {...register("fullName")}
        placeholder="Nama Lengkap"
        className="border p-2 rounded"
      />
      {errors.fullName && (
        <p className="text-red-500 text-sm">{errors.fullName.message}</p>
      )}

      <input
        {...register("email")}
        placeholder="Email"
        className="border p-2 rounded"
      />
      {errors.email && (
        <p className="text-red-500 text-sm">{errors.email.message}</p>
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

      <input
        type="password"
        {...register("confirmPassword")}
        placeholder="Konfirmasi Password"
        className="border p-2 rounded"
      />
      {errors.confirmPassword && (
        <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>
      )}

      <input
        {...register("age")}
        placeholder="Umur"
        className="border p-2 rounded"
      />
      {errors.age && (
        <p className="text-red-500 text-sm">{errors.age.message}</p>
      )}

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-700 text-white p-2 rounded"
      >
        Register
      </button>
    </form>
  );
}
