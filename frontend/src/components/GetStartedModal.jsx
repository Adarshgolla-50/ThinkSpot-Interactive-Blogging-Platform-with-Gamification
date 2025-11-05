import { useState } from "react";
import { Dialog } from "@headlessui/react";

export default function GetStartedModal({ open, onClose, onOpenSignin }) {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState(""); // error / success

  const handleSignup = async (e) => {
    e.preventDefault();

    const payload = { username, email, password };

    const res = await fetch("http://localhost:5000/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (!res.ok) {
      setMsgType("error");
      setMsg(data.error || "Something went wrong");
      return;
    }

    setMsgType("success");
    setMsg("Account created successfully ✅");

    // after 1.2 sec close and open signin
    setTimeout(() => {
      onClose();
      onOpenSignin();
    }, 1200);
  };

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="bg-white w-full max-w-md p-8 rounded-xl border font-body">
          <Dialog.Title className="text-2xl font-heading mb-4">
            Create your ThinkSpot account
          </Dialog.Title>

          {msg && (
            <p className={`text-sm text-center mb-2 ${msgType === "error" ? "text-red-600" : "text-green-600"}`}>
              {msg}
            </p>
          )}

          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
              className="border rounded-md p-3"
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-md p-3"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border rounded-md p-3"
              required
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-full font-medium mt-2"
            >
              Sign Up
            </button>

            <p className="mt-4 text-sm text-center">
              Already have an account?{" "}
              <span
                onClick={() => {
                  onClose();
                  onOpenSignin();
                }}
                className="underline cursor-pointer text-black font-medium"
              >
                Sign in
              </span>
            </p>
          </form>

          <button
            onClick={onClose}
            className="mt-6 text-sm underline text-black/70"
          >
            Close
          </button>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
