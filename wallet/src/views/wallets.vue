<template>
  <div>
    <Header></Header>
    <main>
      <div class="wallets">
        <Wallet v-for="wallet in walletData" :key="wallet.name" :walletName="wallet.name" :locked="wallet.locked"></Wallet>
      </div>
    </main>
  </div>
</template>

<script>
import Wallet from '../components/wallet.vue'
import Header from '../components/header.vue'
import { createBeekeeper } from '@/helpers/beekeeperSession'


export default {
  name: 'Wallets',
  components: {
    Wallet,
    Header,
  },
  data() {
    return {
      walletData: [],
    }
  },
  async created() {
    const beekeeperSession = await createBeekeeper()
    this.walletData = await this.fetchWalletsData(beekeeperSession)
  },
  methods: {
    async fetchWalletsData(session) {
      const walletData = []

      const wallets = await session.listWallets()

      for (const wallet of wallets) {
        const walletLocked = wallet.unlocked == undefined ? true : false
        const walletDataItem = {
          name: wallet.name,
          locked: walletLocked
        }
        walletData.push(walletDataItem);
      }

      return walletData;
    }
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
* {
  font-family: "Montserrat", sans-serif;
  box-sizing: border-box;
}
.wallets {
  width: 100%;
  height: 100%;
  padding: 10%;
  display: flex;
  flex-flow: row wrap;
  justify-content: flex-start;
  align-items: start;
  gap: 50px;
}
</style>