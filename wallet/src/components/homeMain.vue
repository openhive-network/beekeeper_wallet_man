<template>
    <main>
        <p>Create wallet</p>
        <router-link to="/createWallet"><Button class="spin" :class="['fa', 'fa-circle-plus']"></Button></router-link>
    </main>
</template>

<script>
  import Button from './button_awesome.vue'
  export default {
    name: 'homeMain',
    components: {
        Button
    }
  }
</script>

<style>
main {
    width: 100%;
    min-height: 88vh;
    background: rgb(27,27,27);
background: -moz-linear-gradient(74deg, rgba(27,27,27,1) 0%, rgba(34,34,34,1) 100%);
background: -webkit-linear-gradient(74deg, rgba(27,27,27,1) 0%, rgba(34,34,34,1) 100%);
background: linear-gradient(74deg, rgba(27,27,27,1) 0%, rgba(34,34,34,1) 100%);
filter: progid:DXImageTransform.Microsoft.gradient(startColorstr="#1b1b1b",endColorstr="#222222",GradientType=1); 
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
p {
    font-size: 20px;
    color: #f0f8ff;
    font-weight: bold;
    margin-bottom: 50px;
}
.spin {
    font-size: 100px;
    background-color: #000;
    color: white;
    border: none;
    background: none;
    transition: .8s ease-in-out;
}

.spin:hover{
    animation-name: spin;
    animation-duration: 1s;
    opacity: 60%;
    cursor: pointer;
}

@keyframes spin {
    from {
        transform:rotate(0deg);
    }
    to {
        transform:rotate(90deg);
    }
}
</style>