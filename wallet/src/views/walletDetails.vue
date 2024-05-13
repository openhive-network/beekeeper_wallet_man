<template>
    <Header></Header>
    <main>
        <p class="details-title">Beekeeper Wallet</p>
        <div class="wallet-details">
            <div class="details-info">
                <h2>Wallet: {{ walletName }}</h2>
                <p>Status: {{ locked ? 'Zablokowany' : 'Odblokowany' }}</p>
                <router-link to="/wallets">Back to wallets list</router-link>
            </div>
            <div class="details-btn">
                <span>Sign the document</span>
                <span>Delete key</span>
                <span>Import key</span>
                <span>Delete wallet</span>
            </div>
        </div>
    </main>
  </template>
  
  <script>
import Header from '../components/header.vue'
  export default {
    components: {
        Header
    },
    props: {
      walletName: {
        type: String,
        // required: true
      },
      locked: {
        type: Boolean,
        required: true
      }
    }
  }
  </script>

  <style>
    .wallet-details {
    width: 50%;
    background: rgb(41,41,41);
background: linear-gradient(243deg, rgba(41,41,41,1) 42%, rgba(52,52,52,1) 42%);
    padding: 50px;
    border-radius: 20px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    gap: 50px;
    }

    .details-info {
        display: flex;
        flex-direction: column;
        gap: 50px;
    }

    .details-btn {
        display: flex;
        flex-direction: column;
        gap: 50px;
        color: rgba(255, 255, 255, 0.671);
        font-size: 18px;
        font-weight: 600;
    }

    .details-btn > span {
        transition: .2s ease-in-out;
    }

    .details-btn > span:hover {
        cursor: pointer;
        color:rgba(255, 255, 255, 0.884);
    }

    .details-btn > span:last-child {
        font-size: 20px;
        color: rgba(255, 0, 0, 0.4);
        text-shadow: 0 0 100px rgba(201, 0, 0, 0.5);
        transition: .2s ease-in-out;
    }

    .details-btn > span:last-child:hover {
        cursor: pointer;
        font-size: 20px;
        color: rgba(255, 0, 0, 0.6);
        text-shadow: 0 0 100px rgba(201, 0, 0, 0.55);
    }

    .details-title {
        color: rgba(255, 255, 255, 0.384);
        margin-bottom: 10px;
        font-size: 15px;
    }

    .wallet-details h2 {
        margin: 0;
        color: whitesmoke;
    }

    .wallet-details p {
        margin: 0;
        color: rgb(221, 221, 221);
    }

    .wallet-details a {
    font-size: 20px;
    font-weight: 600;
    color:rgba(255, 255, 255, 0.671);
    transition: .2s ease-in-out;
    }

    .wallet-details a:hover {
    color:rgba(255, 255, 255, 0.884);
    }

  </style>

  
  
  