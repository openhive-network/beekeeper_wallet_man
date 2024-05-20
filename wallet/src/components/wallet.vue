<template>
  <div class="wallet">
    <p class="wallet-title">Beekeeper Wallet</p>
    <div class="wallet_info">
      <p class="wallet-name">{{ tooLongWalletName }}</p>
      <i v-if="locked" class="fa-solid fa-lock"></i>
      <i v-else class="fa-solid fa-lock-open"></i>
    </div>
    <p v-if="!locked" class="key"><i class="fa-solid fa-key"></i>{{ keysAmount }}</p>
    <router-link :to="'/wallet/' + walletName">
      <Button msg="Go to details" className="fa-solid fa-angle-right" class="goto_details"></Button>
    </router-link>
  </div>
</template>

<script>
import Button from './button_awesome.vue';

export default {
  name: 'GoToDetails',
  components: { Button },
  props: {
    walletName: { type: String, required: true },
    locked: { type: Boolean, required: true },
    keysAmount: { type: Number, required: true }
  },
  computed: {
    tooLongWalletName() {
      const maxWalletNameLength = 12;
      if (this.walletName.length > maxWalletNameLength) {
        return this.walletName.slice(0, maxWalletNameLength) + '...';
      } else {
        return this.walletName;
      }
    }
  }
}
</script>

<style>
.wallet {
  width: 100%;
  height: 200px;
  padding: 20px;
  background: rgb(41,41,41);
  background: linear-gradient(243deg, rgba(41,41,41,1) 42%, rgba(52,52,52,1) 42%);
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: start;
  gap: 20px;
}

.wallet-name {
  max-width: 200px;
  overflow: hidden;
}
.wallet-title {
  font-size: 15px !important;
  font-weight: 700 !important;
  color: rgba(255, 255, 255, 0.671) !important;
  margin: 0 !important;
}
.wallet_info {
  width: 100%;
  padding: 0 20% 0 0;
  height: max-content;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 25px;
}
.wallet_info p {
  color: whitesmoke;
  margin: 0;
}
.key {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  text-align: center;
  color: rgba(255, 255, 255, 0.651) !important;
  font-size: 18px !important;
  gap: 12px;
  margin: 0;
}
.fa-lock {
  font-size: 20px;
  color: rgba(255, 0, 0, 0.5);
  text-shadow: 0 0 80px rgb(201, 0, 0);
}
.fa-lock-open {
  font-size: 20px;
  color: rgba(136, 255, 0, 0.5);
  text-shadow: 0 0 80px rgb(120, 224, 0);
}
.wallet a {
  text-decoration: none;
}
.goto_details {
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.671);
  transition: .2s ease-in-out;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: row;
  border: none;
  background: none;
}
.goto_details:hover {
  gap: 15px;
  color: rgba(255, 255, 255, 0.884);
}
</style>