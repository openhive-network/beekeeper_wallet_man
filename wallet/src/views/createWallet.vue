<template>
    <Header></Header>
    <Main></Main>
</template>

<script>
import Header from '../components/header.vue'
import Main from '../components/main.vue'

export default {

  name: 'createWallet',
  components: {
    Header,
    Main
  }
}
</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
* {
    font-family: "Montserrat", sans-serif;
    box-sizing: border-box;
    margin: 0;
  }
</style>