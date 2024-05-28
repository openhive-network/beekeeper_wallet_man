<template>
  <main class="main-homeMain">
    <section class="left">
      <p>Your wallets</p>
      <div class="sort-buttons">
        <button class="sort-button" @click="sortWallets('asc')">A - Z</button>
        <button class="sort-button" @click="sortWallets('desc')">Z - A</button>
      </div>
      <button @click="closeWallets()" class="close-button">Close all wallets</button>
      <div class="wallets" >
      <Wallet v-for="wallet in walletData" :key="wallet.name" :walletName="wallet.name" :locked="wallet.locked" :keysAmount = "wallet.keysAmount" id="wallets"></Wallet>
      </div> 
    </section>
      <section class="right">
          <p>Create wallet</p>
        <router-link to="/createWallet"><Button class="spin" :class="['fa', 'fa-circle-plus']"></Button></router-link>
      </section>
  </main>
</template>

<script>
import Button from './button_awesome.vue'
import Wallet from '../components/wallet.vue'

export default {
  name: 'homeMain',
  components: {
      Button,
      Wallet
  },
  data() {
    return {
      walletData: [],
    }
  },
  async created() {
    const beekeeperSession = this.$beekeeper
    this.walletData = await this.fetchWalletsData(beekeeperSession)
  },
  methods: {
    sortWallets(order){
      if(order == 'asc'){
        this.walletData.sort((a,b) => a.name.localeCompare(b.name))
      }
      else if(order = 'desc'){
        this.walletData.sort((a,b) => b.name.localeCompare(a.name))
      }
    },
    async closeWallets() {
    try {
      await this.$beekeeper.lockAll();
      this.walletData = await this.fetchWalletsData(this.$beekeeper);
    } catch (error) {
      console.error('Błąd podczas zamykania wszystkich portfeli:', error);
    }
  },
    async fetchWalletsData(session) {
      const walletData = []

      const wallets = await session.listWallets()

      for (const wallet of wallets) {
        const walletLocked = wallet.unlocked == undefined ? true : false
        let amount = 0
        if(wallet.unlocked){
          amount = wallet.unlocked.getPublicKeys().length
        }
        const walletDataItem = {
          name: wallet.name,
          locked: walletLocked,
          keysAmount: amount
        }
        walletData.push(walletDataItem);
      }

      return walletData;
    }
  }
}
</script>

<style>
.main-homeMain {
  width: 100%;
  min-height: 88vh;
  background: rgb(27,27,27);
background: -moz-linear-gradient(74deg, rgba(27,27,27,1) 0%, rgba(34,34,34,1) 100%);
background: -webkit-linear-gradient(74deg, rgba(27,27,27,1) 0%, rgba(34,34,34,1) 100%);
background: linear-gradient(74deg, rgba(27,27,27,1) 0%, rgba(34,34,34,1) 100%);
filter: progid:DXImageTransform.Microsoft.gradient(startColorstr="#1b1b1b",endColorstr="#222222",GradientType=1); 
  display: flex;
  flex-direction: row;
  align-items: start;
  justify-content: space-around;
}

.main-homeMain p {
font-size: 25px;
  color: #f0f8ff;
  font-weight: bold;
}

.left {
padding: 5%;
width: 50%;
height: 88vh;
display: flex;
flex-direction: column;
justify-content: space-around;
align-items: center;
gap: 50px;
}

.wallets {
width: 100%;
height: 80%;
padding: 0 5%;
display: flex;
flex-flow: column;
justify-content: flex-start;
align-items: center;
gap: 50px;
overflow: scroll;
-webkit-overflow-scrolling: touch;
}

.right {
  width: 50%;
  height: 88vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 30px;
}

.close-button {
border-radius: 15px;
background-color: #333;
border: none;
color: #dadada;
padding: .8rem 1.4rem;
transition: .2s ease-in-out;
}

.close-button:hover {
transform: scale(1.1);
cursor: pointer;
}

.sort-buttons button {
width: 100px;
height: 30px;
color: #dadada;
border: none;
font-size: 15px;
font-weight: 600;
transition: .2s ease-in-out;
}

.sort-buttons button:first-child {
background: rgb(48,48,48);
}

.sort-buttons button:last-child {
background: rgb(41, 41, 41);
}

.sort-buttons button:hover {
background: rgb(61, 61, 61);
}

.main-homeMain > section > p {
  font-size: 25px;
  color: #f0f8ff;
  font-weight: bold;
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

@media (max-width: 600px) {
.main-homeMain {
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
}

.left, .right {
  width: 100%;
}
}
</style>