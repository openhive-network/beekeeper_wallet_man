<template>
    <header>
        <router-link to="/"><h1>Beekeeper Wallet</h1></router-link>
        <RemTime min="15" sec="00"></RemTime>
    </header>
</template>

<script>
import RemTime from '../components/wallets_time.vue'
export default {
  name: 'header',
  components: {
  RemTime
}
}

</script>

<style>
header {
    padding: 0 5% 0 5%;
    height: 12vh;
    background: rgb(14,14,14);
background: linear-gradient(28deg, rgba(14,14,14,1) 0%, rgba(27,27,27,1) 100%); 
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 3px solid;
    border-image: radial-gradient(rgb(238, 255, 0), rgb(255, 174, 0)) 1;
}
header h1, header p  {
  font-size: 30px;
  color: #f0f8ff;
  font-weight: 700;
  text-decoration: none;
  margin: 0;
}

header > * {
  padding: 0 20px;
}

.header_nav {
    display: flex;
    flex-wrap: row wrap;
    align-items: center;
    justify-content: center;
    gap: 5vw;
}

header p {
  font-weight: 600;
  position: relative;
  font-size: 20px;
}

.header_nav p::before {
  content: '';
  position: absolute;
  width: 100%;
  height: 2px;
  border-radius: 4px;
  background-color: #f0f8ff;
  bottom: -10px;
  left: 0;
  transform-origin: right;
  transform: scaleX(0);
  transition: transform .3s ease-in-out;
}

.header_nav p:hover::before {
  transform-origin: left;
  transform: scaleX(1);
}

header a {
    text-decoration: none;
}

@media (max-width: 600px) {
  header {
    display: block;
    height: max-content;
    text-align: center;
  }
  header h1 {
  font-size: 20px;
  }
  header p {
    font-size: 15px;
    margin-bottom: 20px;
  }
}
</style>