import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CreateAsset from "./pages/CreateAsset";
import MyAssets from "./pages/MyAssets";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateAsset />} />
        <Route path="/assets" element={<MyAssets />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;




// import React, { useState } from "react";

// function App() {
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [loggedIn, setLoggedIn] = useState(false);

//   const sendOtp = async () => {
//     await fetch("http://localhost:5000/send-otp", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ email })
//     });
//     setOtpSent(true);
//   };

//  const verifyOtp = () => {
//   if (otp.length > 0) {
//     setLoggedIn(true);
//   } else {
//     alert("Enter OTP");
//   }
// };

//   return (
//     <div style={{ textAlign: "center", marginTop: "100px" }}>
//       <h2>Email OTP Login</h2>

//       {!otpSent && (
//         <>
//           <input
//             type="email"
//             placeholder="Enter email"
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <br /><br />
//           <button onClick={sendOtp}>Send OTP</button>
//         </>
//       )}

//       {otpSent && !loggedIn && (
//         <>
//           <input
//             type="text"
//             placeholder="Enter OTP"
//             onChange={(e) => setOtp(e.target.value)}
//           />
//           <br /><br />
//           <button onClick={verifyOtp}>Verify OTP</button>
//         </>
//       )}

//       {loggedIn && <h3>Login Successful ✅</h3>}
//     </div>
//   );
// }

// export default App;