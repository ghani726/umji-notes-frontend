import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router";
import useAuth from "../../hooks/Auth";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Login, AutoLogin, RefreshToken } from "../../api/AuthAPI";
import { useNavigate } from "react-router";
const LoginPage = () => {
  const navigate = useNavigate();

  const { setIsLoggedIn, setUser, setAccessToken, setCurrentSession } =
    useAuth();

  useEffect(() => {
    setIsLoggedIn(false);
    const LoginAuto = async () => {
      try {
        toast.loading("Wait! Logging you in.");
        const resT = await RefreshToken();

        const res = await AutoLogin(resT.token);

        if (res.message === "Token not found") {
          toast.dismissAll();
          return toast.error("Auto login failed. Please login yourself.");
        }
        if (res.isLoggedIn) {
          setIsLoggedIn(true);
          setUser(res.user);
          setAccessToken(res.token);
          setCurrentSession(res.currentSession);
        }
        toast.dismissAll();
        toast.success(
          <span>
            Welcome back <strong>{res.user.fullName}</strong>
          </span>,
          {
            style: {
              maxWidth: "fit-content",
            },
            iconTheme: {
              primary: "#4a12f3",
            },
            duration: 6000,
          },
        );
        navigate("/app/", { replace: true });
      } catch (error) { 
        toast.dismissAll();
        if (error.response && Array.isArray(error.response.data.errors)) {
          error.response.data.errors.map((e) => toast.error(e.msg));
        } else if (error.response) {
          if (error.response.data.message === "Token not found") {
            return toast.error("Please login first.");
          } else if (error.response.data.message === "Session not found") {
            return toast.error(
              "You were logged out successfully. Please login again.",
            );
          }
          return toast.error(error.response.data.message);
        } else {
          return toast.error(error.message);
        }
      }
    };

    LoginAuto();
  }, [navigate, setAccessToken, setIsLoggedIn, setUser, setCurrentSession]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await Login(data);

      if (res.isLoggedIn) {
        setIsLoggedIn(true);
        setUser(res.user);
        setAccessToken(res.token);
        setCurrentSession(res.currentSession);
      }
      toast.success(
        <span>
          Welcome back <strong>{res.user.fullName}</strong>
        </span>,
        {
          style: {
            maxWidth: "fit-content",
          },
          iconTheme: {
            primary: "#4a12f3",
          },
          duration: 6000,
        },
      );
      navigate("/app/", { replace: true });
    } catch (error) {
      if (error.response) {
        return toast.error(error.response.data.message);
      } else {
        return toast.error(error.message);
      }
    }
  };

  const [passwordHidden, setPasswordHidden] = useState(true);

  if (errors.userName) {
    toast.dismiss();
    toast.error(errors.userName.message);
  } else if (errors.password) {
    toast.dismiss();
    toast.error(errors.password.message);
  }

  return (
    <div className="bg-white transition-all duration-500 ease-in-out h-auto min-w-80 w-auto ms:min-w-md lg:w p-6 md:p-8 rounded-3xl absolute top-1/2 left-1/2 -translate-1/2 flex flex-col justify-center items-center gap-6">
      <div className="flex flex-col justify-center items-center gap-2">
        <h1 className="text-3xl font-bold text-primary-700">UMJI Notes</h1>
        <h4 className="font-normal text-sm text-secondary-600">
          Login into your account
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
          Sign In
        </button>
      </form>
      <div className="flex justify-center items-center text-sm text-secondary-600">
        <p>First time setup?</p>
        <pre> </pre>
        <Link to="/register" className="text-primary-700 font-semibold">
          Register New Account
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;
