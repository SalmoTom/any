import { useState } from "react"
import "./login.css"
import logo from "../assets/logo.png"

const Login = () => {
  const [username, setUsername] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [showPassword, setShowPassword] = useState<boolean>(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    // for now – frontend only
    console.log({ username, password })
  }

  return (
    <div className="login-container">
      {/* LEFT */}
      <div className="login-left">
        <h1>Welcome<br />Back!</h1>
        <p className="subtitle">Enter details to continue.</p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              👁
            </span>
          </div>

          <button type="submit">Log in</button>
        </form>
      </div>

      {/* RIGHT */}
      <div className="login-right">
        <img src={logo} alt="BDB Auditing Services" />
      </div>
    </div>
  )
}

export default Login
