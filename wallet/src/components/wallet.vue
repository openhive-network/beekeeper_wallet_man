<template>
    <div class="wallet">
        <p class="wallet-title">Beekeeper Wallet</p>
        <div class="wallet_info">
            <p class="wallet-name">{{ tooLongWalletName }}</p>
            <i v-if="locked" class="fa-solid fa-lock"></i>
            <i v-else class="fa-solid fa-lock-open"></i>
        </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
        walletName: {
            type: String,
            required: true
        },
        locked: {
            type: Boolean,
            required: true
        }
    },
    computed: {
      tooLongWalletName(){
        const maxWalletNameLength = 12
        if(this.walletName.length > maxWalletNameLength){
          return this.walletName.slice(0, maxWalletNameLength) + '...'
        }
        else {
          return this.walletName;
        }
    }
    }
  }
  </script>
  
  <style>
  .wallet {
    width: 300px;
    height: 200px;
    background: rgb(41,41,41);
background: linear-gradient(243deg, rgba(41,41,41,1) 42%, rgba(52,52,52,1) 42%); 
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }

  .wallet-name {
    max-width: 200px;
    overflow: hidden;
  }

  .wallet-title {
    font-size: 15px;
    margin: 20px 0 0 20px;
    color: rgba(255, 255, 255, 0.671);
  }

  .wallet_info {
    width: 100%;
    height: 80px;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    align-items: center;
  }

  .wallet_info p {
    color: whitesmoke;
    margin: 0;
  }

  .fa-lock{
    font-size: 20px;
    color: rgba(255, 0, 0, 0.5);
    text-shadow: 0 0 80px rgb(201, 0, 0);
  }

  .fa-lock-open{
    font-size: 20px;
    color: rgba(136, 255, 0, 0.5);
    text-shadow: 0 0 80px rgb(120, 224, 0);
  }
  </style>