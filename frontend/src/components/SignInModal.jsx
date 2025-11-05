import { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";

export default function SignInModal({ open, onClose, onOpenSignup, onSigninSuccess }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [msg, setMsg] = useState(null);
  const [msgType, setMsgType] = useState("");

  useEffect(() => {
    if(open){
      setMsg(null);
      setMsgType("");
    }
  }, [open]);


  const handleSignin = async (e) => {
    e.preventDefault();

    const payload = { email, password };

    const res = await fetch("http://localhost:5000/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg(data.error || "Signin failed");
      setMsgType("error");
      return;
    }

    setMsg("Login success!");
    setMsgType("success");

    // store token + user (important)
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    // after delay → close + pass user to parent
    setTimeout(() => {
      onClose();
      if (onSigninSuccess) onSigninSuccess(data.user);
    }, 800);
  };


  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="bg-white w-full max-w-md p-8 rounded-xl border font-body">

          <Dialog.Title className="text-2xl font-heading mb-4">Sign In</Dialog.Title>

          {msg && (
            <p className={`text-sm mb-2 ${msgType === "error" ? "text-red-600" : "text-green-600"}`}>
              {msg}
            </p>
          )}

          <form onSubmit={handleSignin} className="flex flex-col gap-4">
            <input type="email" placeholder="Email" value={email}
              onChange={(e) => setEmail(e.target.value)} className="border rounded-md p-3" required />

            <input type="password" placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)} className="border rounded-md p-3" required />

            <button type="submit" className="w-full bg-black text-white py-3 rounded-full font-medium mt-2">
              Sign In
            </button>
          </form>

          <p className="mt-4 text-sm text-center">
            Don’t have an account?{" "}
            <span
              onClick={() => { onClose(); onOpenSignup(); }}
              className="underline cursor-pointer font-medium"
            >
              Create account
            </span>
          </p>

          <button
            onClick={() => { setMsg(null); setMsgType(""); onClose(); }}
            className="mt-6 text-sm underline text-black/70"
          >
            Close
          </button>

        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
