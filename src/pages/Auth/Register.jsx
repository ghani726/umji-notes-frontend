import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import useAuth from "../../hooks/Auth";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Register } from "../../api/AuthAPI";

const RegisterPage = () => {
	const navigate = useNavigate();
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm();

	const onSubmit = async (data) => {
		try {
			const res = await Register(data);

			if (res.isLoggedIn) {
				setIsLoggedIn(res.isLoggedIn);
				setUser(res.user);
				setAccessToken(res.token);
				setCurrentSession(res.currentSession)
			}

			toast.success(<span>Registered successfully</span>, {
				style: {
					maxWidth: "fit-content",
				},
				iconTheme: {
					primary: "#4a12f3",
				},
				duration: 6000,
			});
			navigate("/app/", { replace: true });
		} catch (error) {
			if (error.response && Array.isArray(error.response.data.errors)) {
				error.response.data.errors.map((e) => toast.error(e.msg));
			} else if (error.response) {
				return toast.error(error.response.data.message);
			} else {
				return toast.error(error.message);
			}
		}
	};
	const { setIsLoggedIn, setUser, setAccessToken, setCurrentSession } = useAuth();

	const [passwordHidden, setPasswordHidden] = useState(true);

	if (errors.fullName) {
		toast.dismiss();
		toast.error(errors.fullName.message);
	} else if (errors.email) {
		toast.dismiss();
		toast.error(errors.email.message);
	} else if (errors.userName) {
		toast.dismiss();
		toast.error(errors.userName.message);
	} else if (errors.password) {
		toast.dismiss();
		toast.error(errors.password.message);
	}

	return (
		<div className="bg-white transition-all duration-500 ease-in-out h-auto min-w-80 w-auto ms:min-w-md lg:w p-6 md:p-8 rounded-3xl absolute top-1/2 left-1/2 -translate-1/2 flex flex-col justify-center items-center gap-6">
			<div className="flex flex-col justify-center items-center gap-2">
				<h1 className="text-3xl font-bold text-primary-700 text-center">
					Welcome to UMJI Notes
				</h1>
				<h4 className="font-normal text-sm text-secondary-600">
					Lets setup your account
				</h4>
			</div>

			<form
				onSubmit={handleSubmit(onSubmit)}
				className="inputFeilds w-full flex flex-col gap-6"
			>
				<div className="input-box text-lg bg-gray-100 rounded-2xl px-4">
					<input
						type="text"
						className="outline-none"
						placeholder=" "
						{...register("fullName", {
							required: {
								value: true,
								message: "Full name is required.",
							},
							minLength: {
								value: 4,
								message:
									"Full name must be 4 to 30 characters.",
							},
							maxLength: {
								value: 30,
								message:
									"Full name must be 4 to 30 characters.",
							},
							pattern: {
								value: /^(?!.*[-' ]{4})[a-zA-Z](?:[a-zA-Z' -]{0,26}[a-zA-Z])?$/,
								message: "Enter a valid full name.",
							},
						})}
					/>
					<label htmlFor="fullName">Full Name</label>
				</div>
				<div className="input-box text-lg bg-gray-100 rounded-2xl px-4">
					<input
						type="text"
						className="outline-none"
						placeholder=" "
						{...register("email", {
							required: {
								value: true,
								message: "Email is required.",
							},
							pattern: {
								value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
								message: "Enter a valid email address.",
							},
						})}
					/>
					<label htmlFor="email">Email</label>
				</div>
				<div className="input-box text-lg bg-gray-100 rounded-2xl px-4">
					<input
						type="text"
						className="outline-none"
						placeholder=" "
						{...register("userName", {
							required: {
								value: true,
								message: "Username is required.",
							},
							minLength: {
								value: 4,
								message: "Username must be 4 to 16 characters.",
							},
							maxLength: {
								value: 16,
								message: "Username must be 4 to 16 characters.",
							},
							pattern: {
								value: /^(?!.*[_\-\.]{2})[a-z0-9_\-\.]{4,16}$/, //eslint-disable-line
								message: "Enter a valid username.",
							},
						})}
					/>
					<label htmlFor="userName">Username</label>
				</div>
				<div className="input-box-p text-lg bg-gray-100 rounded-2xl px-4">
					<input
						type={passwordHidden ? "password" : "text"}
						className="outline-none"
						placeholder=" "
						{...register("password", {
							required: {
								value: true,
								message: "Password is required.",
							},
							minLength: {
								value: 6,
								message: "Password must be 6 to 30 characters.",
							},
							maxLength: {
								value: 30,
								message: "Password must be 6 to 30 characters.",
							},
							pattern: {
								value: /^[a-zA-Z0-9_\-.@!#$]{6,30}$/,
								message: "Enter a valid password.",
							},
						})}
					/>
					<label htmlFor="userName">Password</label>
					<div
						className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-400"
						onClick={() => {
							setPasswordHidden((prev) => !prev);
						}}
					>
						{passwordHidden ? <Eye /> : <EyeOff />}
					</div>
				</div>
				{/* <div className="w-full text-right text-sm text-primary-700 font-semibold">
					Forgot Password?
				</div> */}
				<button
					type="submit"
					disabled={isSubmitting}
					className="p-3 text-center bg-primary-600 disabled:bg-primary-400 disabled:active:scale-100 disabled:cursor-not-allowed rounded-2xl active:scale-95  transition-all ease-in-out duration-300 text-white font-semibold"
				>
					Create Account
				</button>
			</form>
			<div className="flex justify-center items-center text-sm text-secondary-600 gap-1">
				<p>Already have an account?</p>
				<Link to="/login" className="text-primary-700 font-semibold">
					Login
				</Link>
			</div>
		</div>
	);
};

export default RegisterPage;
