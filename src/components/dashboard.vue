<template>
  <div class="all ">
    <div class="sidebar" :class="{ show: show }">
    <div class="profile">
      <img src="https://i.pravatar.cc/100" alt="profile">
    </div>

    <ul class="menu">
      <li>Home</li>
      <li>About</li>
      <li>Pages</li>
      <li>Portfolio</li>
      <li>Contact</li>
    </ul>

    <div class="footer">
      <p>Copyright ©2026 All rights reserved</p>
      <p>This template is made with by <span>Colorlib.com</span></p>
    </div>
  </div>

  <!-- MAIN CONTENT -->
  <div class="main">

    <div class="topbar">
      <div class="menu-btn" @click="show = !show">☰</div>
      <nav>
        <a href="#" class="active">Home</a>
        <a href="#">About</a>
        <a href="#">Portfolio</a>
        <a href="#">Contact</a>
      </nav>
    </div>

    <div class="content">
      <h1>Sidebar #01</h1>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
      </p>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
      </p>
    </div>

  </div>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: "dashboardComponent",

  setup(){
    const show = ref('false')

    
    return{
        show,
    }
  }
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: sans-serif;
}

.all {
  display: flex;
}

/* SIDEBAR */
.sidebar {
  width: 260px;
  height: 100vh;
  background: #1a1513;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
}

.profile {
  text-align: center;
  margin-bottom: 30px;
}

.profile img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
}

.menu {
  list-style: none;
}

.menu li {
  padding: 12px 10px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  cursor: pointer;
}



.menu li:hover {
  color: orange;
}

/* FOOTER */
.footer {
  font-size: 12px;
  color: #aaa;
}

.footer span {
  color: orange;
}

/* MAIN AREA */
.main {
  flex: 1;
  background: #f5f5f5;
  min-height: 100vh;
}

/* TOPBAR */
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 25px;
  background: #fff;
  border-bottom: 1px solid #ddd;
}

.menu-btn {
  background: orange;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
}

.topbar nav a {
  margin-left: 20px;
  text-decoration: none;
  color: #555;
}

.topbar nav a.active {
  color: black;
  font-weight: bold;
}

/* CONTENT */
.content {
  padding: 40px;
}

.content h1 {
  margin-bottom: 20px;
}

.content p {
  margin-bottom: 20px;
  color: #666;
  line-height: 1.6;
}
.show{
    display: none;
}


</style>
