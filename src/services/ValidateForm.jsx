export default function validateForm(formData, setErrors, isLogin) {
  const newErrors = {};

  if (isLogin) {
    if (!formData.username) newErrors.username = "Username is required";
    else if (formData.username.length < 5)
      newErrors.username = "Username must be at least 5 characters";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
  } else {
    if (!formData.name) newErrors.name = "Name is required";

    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";

    if (!formData.username) newErrors.username = "Username is required";
    else if (formData.username.length < 5)
      newErrors.username = "Username must be at least 5 characters";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
}