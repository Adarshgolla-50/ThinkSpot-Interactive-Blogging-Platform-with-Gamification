import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SignInModal from "../components/SigninModal";
import GetStartedModal from "../components/GetStartedModal";

export default function Stories() {
    const [openSigninModal, setOpenSigninModal] = useState(false);
    const [openSignupModal, setOpenSignupModal] = useState(false);
    const navigate = useNavigate();

    const freeStories = [
        { title: "How Small Decisions Change Life", content: "full story text..." },
        { title: "Why Thinking Slowly Improves Outcomes", content: "full story text..." },
        { title: "Power of Reframing Thoughts", content: "full story text..." },
    ];

    const lockedStories = [
        { title: "Breaking Comfort Zones the Right Way" },
        { title: "How To Use Pain As Strength" },
        { title: "Ideas That Create Identity Shift" },
    ];

    return (
        <section className="px-8 md:px-20 py-16 font-body">
            <h1 className="text-4xl font-heading mb-8">Trending Stories</h1>

            {freeStories.map((s, i) => (
                <div key={i} className="mb-10 border-b pb-6">
                    <h2 className="text-2xl font-heading">{s.title}</h2>
                    <p className="mt-3 opacity-90">{s.content}</p>
                </div>
            ))}

            <h2 className="text-2xl font-heading mt-10 mb-6">More from ThinkSpot</h2>
            {lockedStories.map((s, i) => (
                <div key={i} className="mb-6 opacity-50 cursor-pointer hover:opacity-70">
                    <h3 className="text-xl">{s.title}</h3>
                    <p className="text-sm mt-1">Sign in to continue reading…</p>
                </div>
            ))}

            <div className="mt-10">
                <button
                    onClick={() => setOpenSigninModal(true)}
                    className="px-6 py-2 bg-black text-white rounded-full text-lg"
                >
                    Sign in to continue reading
                </button>
            </div>

            {/* SIGNIN MODAL */}

            <SignInModal
                open={signinOpen}
                onClose={() => setSigninOpen(false)}
                onOpenSignup={() => setSignupOpen(true)}
                onSigninSuccess={() => navigate("/get-started/topics")}
            />
            {/* Sign up Modal */}
            <GetStartedModal
                open={signupOpen}
                onClose={() => setSignupOpen(false)}
                onOpenSignin={() => setSigninOpen(true)}
            />
        </section>
    );
}
