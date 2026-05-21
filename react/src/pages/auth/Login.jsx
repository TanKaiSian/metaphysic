import React from "react";
import { loginUrl } from "../../shared/route.js"
import {useTranslation} from "react-i18next";
import { LOGIN_SOURCES_TRIQLO } from "../../shared/constant.js";
import { axiosGet, axiosPost } from "../../shared/axios.js";

const Login = ({ setUser }) => {
    const [state, setState] = React.useState({
		email: "",
		password: ""
	})
	const {t} = useTranslation('common');

	function changeHandler(e) {
		const value = e.target.value;
		setState({
			...state,
			[e.target.name]: value
		});
	}

	function submitHandler (e) {
		e.preventDefault();

		axiosPost(loginUrl, state, (onSuccess) => {

			console.log(onSuccess);
			console.log("login");
			onSuccess.data.data.source = LOGIN_SOURCES_TRIQLO;
			localStorage.setItem('Auth', JSON.stringify(onSuccess.data.data))
			setUser(onSuccess.data.data)
		},
		(onFail) => {

			console.log("login - onFail");
			console.log(onFail);
		});
	}

    return (
        <>
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
                <link rel="apple-touch-icon" sizes="76x76" href="../assets/img/apple-icon.png" />
                <link rel="icon" type="image/png" href="../assets/img/favicon.png" />
                <title>
                    Argon Dashboard 2 by Creative Tim
                </title>
                <link href="https://fonts.googleapis.com/css?family=Open+Sans:300,400,600,700" rel="stylesheet" />
                <link href="/assets/css/nucleo-icons.css" rel="stylesheet" />
                <link href="/assets/css/nucleo-svg.css" rel="stylesheet" />
                <link id="pagestyle" href="/assets/css/argon-dashboard.css?v=2.0.4" rel="stylesheet" />
            </head>
            <body className="">
                <main className="main-content  mt-0">
                    <section>
                        <div className="page-header min-vh-100">
                            <div className="container">
                                <div className="row">
                                    <div className="col-xl-4 col-lg-5 col-md-7 d-flex flex-column mx-lg-0 mx-auto">
                                        <div className="card card-plain">
                                            <div className="card-header pb-0 text-start">
                                                <h4 className="font-weight-bolder">Sign In</h4>
                                                <p className="mb-0">Enter your email and password to sign in</p>
                                            </div>
                                            <div className="card-body">
                                                <form role="form" onSubmit={submitHandler}>
                                                    <div className="mb-3">
                                                        <input type="email" className="form-control form-control-lg" placeholder="Email" name="email" value={state.email} onChange={changeHandler} />
                                                    </div>
                                                    <div className="mb-3">
                                                        <input type="password" className="form-control form-control-lg" placeholder="Password" name="password" value={state.password} onChange={changeHandler} />
                                                    </div>
                                                    <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="rememberMe" />
                                                        <label className="form-check-label">Remember me</label>
                                                    </div>
                                                    <div className="text-center">
                                                        <button type="submit" className="btn btn-lg btn-primary btn-lg w-100 mt-4 mb-0">Sign in</button>
                                                    </div>
                                                </form>
                                            </div>
                                            <div className="card-footer text-center pt-0 px-lg-2 px-1">
                                                <p className="mb-4 text-sm mx-auto">
                                                    Don't have an account?
                                                    <a href="#" className="text-primary text-gradient font-weight-bold">Sign up</a>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-6 d-lg-flex d-none h-100 my-auto pe-0 position-absolute top-0 end-0 text-center justify-content-center flex-column">
                                        <div className="position-relative bg-gradient-primary h-100 m-3 px-7 border-radius-lg d-flex flex-column justify-content-center overflow-hidden" style={{ 
                                                backgroundImage: `url('https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/signin-ill.jpg')` 
                                            }}>
                                            <span className="mask bg-gradient-primary opacity-6"></span>
                                            <h4 className="mt-5 text-white font-weight-bolder position-relative">"Attention is the new currency"</h4>
                                            <p className="text-white position-relative">The more effortless the writing looks, the more effort the writer actually put into the process.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
                <script src="/assets/js/core/popper.min.js"></script>
                <script src="/assets/js/core/bootstrap.min.js"></script>
                <script src="/assets/js/plugins/perfect-scrollbar.min.js"></script>
                <script src="/assets/js/plugins/smooth-scrollbar.min.js"></script>
                <script async defer src="https://buttons.github.io/buttons.js"></script>
                <script src="/assets/js/argon-dashboard.min.js?v=2.0.4"></script>
            </body>
        </>
    );
}

export default Login