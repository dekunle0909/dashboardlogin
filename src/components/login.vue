<template>
    <form @submit.prevent="login">
        <div>
            <h1>WELCOME BACK</h1>
            <p>Enter Your Email and Password to Acess Your Account</p>
        </div>
        <div>
            <label for="email">Email</label>
            <input type="email" name="email" id="email" v-model="email">
            <p class="error" v-if="error.email">{{ error.email }}</p>
        </div>
        <div>
            <div class="input-wrapper">
            <label for="password">Password</label>
            <input :class="{ 'input-error': error.Password}" :type="showPassword ? 'text' : 'password'" name="password" id="password" v-model.trim="Password">
            <span @click="showPassword = !showPassword">
                {{ showPassword ? '👁️' : '🙈' }}
            </span>
            </div>
             <p class="error " v-if="error.Password">{{ error.Password }}</p>
        </div>
        <div>
            <label for="rememberMe">Remember me</label>
            <input type="checkbox" name="rememberMe" id="rememberMe">
            <a href="#">forgot Your password?</a>
        </div>
        <div>
            <button type="submit">Login</button>
        </div>
        <div class="divider">
            <span>or login with</span>
        </div>
          <div class="social-login">
    <button class="google-btn" @click="loginWithGoogle">
      <img
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        alt="Google"
        class="icon"
      />
      Continue with Google
    </button>

    <button class="apple-btn" @click="loginWithApple">
      🍎 Continue with Apple
    </button>
  </div>
  <div>
    <p>
      Don't have an account?
      <router-link :to="{ name: 'register' }">Register now</router-link>
    </p>
  </div>
    </form>
</template>

<script>

import { ref, reactive } from 'vue';
import {  useRouter } from 'vue-router';
export default {
    name: 'LoginComponent',
    setup() {
        const email = ref('')
        const Password = ref('')
        const rememberMe = ref(false)
        const showPassword = ref(false);
     const router = useRouter();
        const PasswordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;
    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      const error = reactive({
      email:'',
      Password: ''
    })
    
    
        const loginWithGoogle = () => {
  console.log("Google login clicked!");
};

const loginWithApple = () => {
  console.log("Apple login clicked!");
};

const login = () =>{

 if (!PasswordRegex.test(Password.value)) {
        error.Password = "password incorrect."
        return;
      } error.Password = ''

      if (!emailRegex.test(email.value)) {
        error.email = 'Please enter a valid email address'
        return
      } error.email = ""


    const formData ={
    email:email.value,
    Password: Password.value,
    rememberMe: rememberMe.value
    
}
  console.log('login succefull', formData)

  router.push({ name: "dashboard" });
}
        return {
            email,
            Password,
            rememberMe,
            showPassword,
            login,
            loginWithApple,
            loginWithGoogle,
            error,
           
        }
    }
}
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Inter", sans-serif;
}

form {
  width: 420px;
  margin: 40px auto;
  padding: 30px;
  border: 1px solid #b08d6a;
  border-radius: 8px;
  background: linear-gradient(160deg, #fdf6ee, #f0f2f7, #eef4f0);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.12);
}

form > div {
  margin-bottom: 16px;
}

/* Heading */
form > div:first-child {
  text-align: center;
  margin-bottom: 24px;
}

h1 {
  font-size: 24px;
  margin-bottom: 6px;
  background: linear-gradient(90deg, #7b4f2e, #2e5c8a, #2e7a52);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

form > div:first-child p {
  color: #7a6655;
  font-size: 13px;
}

/* Labels */
label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  text-transform: capitalize;
  color: #5a3e2b;
}

/* Inputs */
input[type="email"],
input[type="text"],
input[type="password"] {
  width: 100%;
  padding: 12px;
  border: 1px solid #a89080;
  border-radius: 50px;
  font-size: 16px;
  background: #fdf9f5;
  color: #2c2c2c;
  transition: all 0.25s ease;
}

input::placeholder {
  color: #b0998a;
}

input:focus {
  outline: none;
  border-color: #2e5c8a;
  background: #f5f8fd;
  box-shadow: 0 0 0 3px rgba(46, 92, 138, 0.12);
}

/* Error State */
.input-error {
  border-color: #dc2626 !important;
}

.input-error:focus {
  border-color: #dc2626 !important;
  background: #fff5f5;
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.2);
}

.error {
  margin-top: 6px;
  color: #dc2626;
  font-size: 13px;
  font-weight: 400;
  text-align: left;
}

/* Password Field */
.input-wrapper {
  position: relative;
}

.input-wrapper input {
  padding-right: 45px;
}

.input-wrapper span {
  position: absolute;
  right: 15px;
  top: 68%;
  transform: translateY(-50%);
  cursor: pointer;
  user-select: none;
  font-size: 18px;
  color: #7b6355;
  transition: color 0.2s ease;
}

.input-wrapper span:hover {
  color: #2e5c8a;
}

/* Remember Me */
form > div:nth-child(4) {
  display: flex;
  align-items: center;
  gap: 8px;
}

form > div:nth-child(4) label {
  margin-bottom: 0;
  font-weight: 500;
}

input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #2e5c8a;
}

form > div:nth-child(4) a {
  margin-left: auto;
  color: #2e5c8a;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

form > div:nth-child(4) a:hover {
  color: #2e7a52;
  text-decoration: underline;
}

/* Login Button */
button[type="submit"] {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 50px;
  color: #f5f0eb;
  font-size: 16px;
  cursor: pointer;
  background: linear-gradient(135deg, #7b4f2e, #2e5c8a, #2e7a52);
  background-size: 200% 200%;
  animation: btnShift 6s ease infinite;
  transition: opacity 0.2s ease, transform 0.15s ease;
}

button[type="submit"]:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

button[type="submit"]:active {
  transform: translateY(0);
}

@keyframes btnShift {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}

/* Divider */
.divider {
  display: flex;
  align-items: center;
  margin: 18px 0;
}

.divider::before,
.divider::after {
  content: "";
  flex: 1;
  border-bottom: 1px solid #c4ab98;
}

.divider span {
  padding: 0 15px;
  color: #7a6655;
  font-size: 14px;
}

/* Social Buttons */
.social-login {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.google-btn,
.apple-btn {
  width: 100%;
  padding: 12px;
  border: 1px solid #b08d6a;
  border-radius: 8px;
  background: #fdf9f5;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 500;
  color: #3b2e25;
  transition: all 0.25s ease;
}

.google-btn:hover,
.apple-btn:hover {
  background: #f0ebe4;
  transform: translateY(-2px);
}

.google-btn:hover {
  border-color: #2e5c8a;
}

.apple-btn:hover {
  border-color: #2e7a52;
}

.icon {
  width: 20px;
  height: 20px;
}

/* Register Link */
form > div:last-child p {
  text-align: center;
  color: #5a3e2b;
  font-size: 14px;
}

form > div:last-child a {
  color: #2e5c8a;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

form > div:last-child a:hover {
  color: #2e7a52;
  text-decoration: underline;
}
</style>