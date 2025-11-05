import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import GetStartedModal from "./GetStartedModal";
import SignInModal from "./SigninModal";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [signupOpen, setSignupOpen] = useState(false);
    const [signinOpen, setSigninOpen] = useState(false);

    const [currentUser, setCurrentUser] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const u = localStorage.getItem("user");
        if (u) setCurrentUser(JSON.parse(u));
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("user");
        setCurrentUser(null);
        navigate("/");
    };

    return (
        <>
            <nav className="flex justify-between items-center py-4 px-8 border-b border-black bg-cream font-body">
                <h1 className="text-4xl font-heading tracking-tight">
                    <Link to="/">ThinkSpot</Link>
                </h1>

                <ul className="hidden md:flex items-center gap-6 text-[17px]">

                    {currentUser ? (
                        <>
                            {/* <li><Link to="/stories">Stories</Link></li> */}
                            <li><Link to="/home">Home</Link></li>
                            <li><Link to="/write">Write</Link></li>
                            <li className="cursor-pointer hover:opacity-70" onClick={handleLogout}>
                                Logout
                            </li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/our-story">Our Story</Link></li>
                            <li><Link to="/stories">Stories</Link></li>
                            <li className="cursor-pointer hover:opacity-70" onClick={() => setSigninOpen(true)}>
                                Write
                            </li>
                            <li className="cursor-pointer hover:opacity-70" onClick={() => setSigninOpen(true)}>
                                Sign In
                            </li>
                            <button
                                onClick={() => setSignupOpen(true)}
                                className="px-5 py-2 rounded-full font-medium bg-black text-white"
                            >
                                Get Started
                            </button>
                        </>
                    )}

                </ul>

            </nav>

            {/* MODALS */}
            <GetStartedModal
                open={signupOpen}
                onClose={() => setSignupOpen(false)}
                onOpenSignin={() => {
                    setSignupOpen(false);
                    setSigninOpen(true);
                }}
            />

            <SignInModal
                open={signinOpen}
                onClose={() => setSigninOpen(false)}
                onOpenSignup={() => setSignupOpen(true)}
                onSigninSuccess={(user) => {
                    setCurrentUser(user);
                    if (!user.onboarding_completed) {
                        navigate("/get-started/topics");
                    } else {
                        navigate("/home");
                    }
                }}
            />
        </>
    );
}
