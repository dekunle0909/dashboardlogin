<template>
  <div>
    <form @submit.prevent="signup">
      <div>
        <h1>Register Your Account</h1>
      </div>

      <div>
        <label for="firstname">firstname</label>
        <input type="text" id="firstname" v-model.trim.lazy="firstname" placeholder="firstname" required />
      </div>

      <div>
        <label for="lastname">lastname</label>
        <input type="text" id="lastname" v-model.trim.lazy="lastname" placeholder="lastname" required />
      </div>

      <div>
        <label for="email">email</label>
        <input :class="{ 'input-error': error.email }" type="email" id="email" v-model.trim="email" placeholder="email" required />
        <p class="error" v-if="error.email">{{ error.email }}</p>
      </div>

      <div class="password-container">
         <div class="input-wrapper">
        <input :class="{ 'input-error': error.password }" :type="showPassword ? 'text' : 'password'" v-model.trim="password" placeholder="Password" required />

        <span @click="showPassword = !showPassword">
          {{ showPassword ? "👁️" : "🙈" }}
        </span>
        </div>
        <p class="error " v-if="error.password">{{ error.password }}</p>
      </div>

      <div class="password-container">
         <div class="input-wrapper">
        <input :class="{ 'input-error': error.comfirmpassword}" :type="comfirmShowPassword ? 'text' : 'password'" v-model.trim="comfirmpassword"
          placeholder="comfirm password" required />

        <span @click="comfirmShowPassword = !comfirmShowPassword">
          {{ comfirmShowPassword ? "👁️" : "🙈" }}
        </span>
        </div>
        <p class="error" v-if="error.comfirmpassword">{{ error.comfirmpassword }}</p>
      </div>
      <div>
        <button type="submit">signup</button>
      </div>
      <div>
        <p>
          Already have an Account?
          <router-link :to="{ name: 'login' }">Sign in</router-link>
        </p>
      </div>
    </form>
  </div>
</template>

<script>
import { reactive, ref } from "vue";
export default {
  name: "registerComponent",

  setup() {
    const firstname = ref("");
    const lastname = ref("");
    const email = ref("");
    const password = ref("");
    const comfirmpassword = ref("");
    const showPassword = ref(false);
    const comfirmShowPassword = ref(false);
    const error = reactive({
      firstname: '',
      lastname: '',
      email:'',
      password: '',
      comfirmpassword: "",
    })
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;
    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


    const signup = () => {
      if (password.value !== comfirmpassword.value) {
        error.comfirmpassword = "password don't macth"
        return;
      } error.comfirmpassword = ''



      console.log("Password:", password.value);
      console.log("Regex result:", passwordRegex.test(password.value));

      if (!passwordRegex.test(password.value)) {
        error.password = "Password does not meet the required requirements. It must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character."
        return;
      } error.password = ''

      if (!emailRegex.test(email.value)) {
        error.email = 'Please enter a valid email address'
        return
      } error.email = ""

      const formData = {
        firstname: firstname.value,
        lastname: lastname.value,
        email: email.value,
        password: password.value,
        comfirmpassword: comfirmpassword.value,
      };

      console.log("Form Submitted Successfully:", formData);
    };



    return {
      firstname,
      lastname,
      email,
      password,
      comfirmpassword,
      signup,
      showPassword,
      comfirmShowPassword,
      error
    };
  },
};
</script>

<style scoped> 
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Inter", sans-serif;
}

div {
  margin-bottom: 16px;
}

/* ---------- Form ---------- */

form {
  width: 420px;
  margin: 40px auto;
  padding: 30px;
  border: 1px solid #b08d6a;
  border-radius: 80px;
  background: linear-gradient(160deg, #fdf6ee, #f0f2f7, #eef4f0);
 box-shadow: 0 10px 30px rgba(123, 79, 46, 0.12);
}

h1 {
  text-align: center;
  margin-bottom: 20px;
  background: linear-gradient(90deg, #7b4f2e, #2e5c8a, #2e7a52);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  text-transform: capitalize;
  color: #5a3e2b;
}

/* ---------- Inputs ---------- */

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #a89080;
  border-radius: 300px;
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
  border-color: #c8f308;
  background: #f5f8fd;
  box-shadow: 0 0 0 3px rgba(46, 92, 138, 0.12);
}

/* ---------- Validation ---------- */

.input-error {
  border-color: #dc2626;
}

.input-error:focus {
  border-color: #dc2626;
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

/* ---------- Password ---------- */

.password-container {
  position: relative;
}

.password-container input {
  padding-right: 45px;
}

.password-container span {
  position: absolute;
  top: 50%;
  right: 15px;
  transform: translateY(-50%);
  cursor: pointer;
  user-select: none;
  font-size: 18px;
  color: #7b6355;
  transition: color 0.2s ease;
}

.password-container span:hover {
  color: #2e5c8a;
}
.input-wrapper {
  position: relative;
}

.input-wrapper span {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
}

/* ---------- Button ---------- */

button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 300px;
  font-size: 16px;
  color: #f5f0eb;
  cursor: pointer;
  background: linear-gradient(135deg, #7b4f2e, #2e5c8a, #2e7a52);
  background-size: 200% 200%;
  animation: btnShift 6s ease infinite;
  transition: opacity 0.2s ease, transform 0.15s ease;
}

button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

button:active {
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

/* ---------- Text ---------- */

p {
  text-align: center;
  font-size: 14px;
  color: #5a3e2b;
}

a {
  color: #2e5c8a;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

a:hover {
  color: #2e7a52;
  text-decoration: underline;
}
</style>