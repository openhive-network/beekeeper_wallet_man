<template>
    <main class="main-main">
      <p>Creating wallet</p>
      <form class="form_password">
        <div class="input-group">
          <label for="wallet-name">Wallet name</label>
          <input type="text" name="wallet-name" id="wallet-name" v-model="walletName" @input="validateName" required>
        </div>
        <p v-if="isWalletNameInvalid" class="isInvalid">Wallet name cannot be empty or contain special characters</p>
        <p v-if="walletExists" class="isInvalid">Wallet with this name already exists</p>
        <div class="input-group">
          <label for="password">Enter password</label>
          <input type="password" name="password" id="password" v-model="password" @input="validatePassword" required>
        </div>
        <div class="input-group">
          <label for="password-check">Repeat password</label>
          <input type="password" name="password-check" id="password-check" v-model="confirmPassword" @input="validatePassword" required>
        </div>
        <p v-if="isPasswordMismatch" class="isInvalid">Passwords must be the same</p>
        <p v-if="isPasswordInvalid" class="isInvalid">Password must be at least 8 characters long, contain at least one number, one special character and one uppercase letter</p>
        <router-link :to="'/wallet/' + walletName">
          <Button :disabled="isButtonDisabled" @click="handleCreateWallet" msg="Continue" className="fa-solid fa-angle-right" class="form_btn" id="form_btn"></Button>
        </router-link>
      </form>
    </main>
  </template>
  
  <script>
  import { createWallet } from '../helpers/walletOperations';
  import Button from './button_awesome.vue';
  import { createBeekeeper } from '../helpers/beekeeperSession'


  
  export default {
    name: 'CreateWallet',
    components: {
        Button
    },
    data() {
      return {
        walletName: '',
        password: '',
        confirmPassword: '',
        walletExists: false,
        isWalletNameInvalid: false,
        isPasswordMismatch: false,
        isPasswordInvalid: false
      };
    },
    methods: {
      async handleCreateWallet() {
        try {
          await createWallet(this.walletName, this.password, this.$beekeeper);
          console.log("Utworzono portfel");
        } catch (error) {
          console.error(error);
        }
      },
      validatePassword() {
        this.isPasswordMismatch = this.password !== this.confirmPassword;
        const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
        this.isPasswordInvalid = !passwordPattern.test(this.password);
      },
      async validateName(){
        const namePattern = /^[a-zA-Z0-9]+$/;
        this.isWalletNameInvalid = !namePattern.test(this.walletName);

        const beekeeperSession = await createBeekeeper()
        const wallets = await beekeeperSession.listWallets()
        this.walletExists = wallets.some(wallet => wallet.name === this.walletName)
      }
    },
    computed: {
      isButtonDisabled() {
        return (
          this.isWalletNameInvalid || 
          this.isPasswordMismatch || 
          this.isPasswordInvalid || 
          this.walletName === '' || 
          this.password === '' ||
          this.walletExists
        );
      }
    }
  };
  </script>
<style>
.main-main {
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
    gap: 20px;
}
.main-main > p {
    font-size: 25px;
    color: #f0f8ff;
    font-weight: bold;
    margin-bottom: 30px;
}
.form_password {
    display: flex;
    flex-flow: column wrap;
    align-items: center;
    justify-content: center;
    gap: 30px;
}

.form_password label {
    color: #ffffffd2;
    font-size: 15px;
    font-weight: 700;
    text-transform: uppercase;
    align-self: flex-start;
    margin: 0 0 10px 10px;
}

.form_password input {
    outline: none;
    border: none;
    width: 320px;
    padding: 15px 20px;
    background: rgb(48,48,48);
background: linear-gradient(90deg, rgba(48,48,48,1) 0%, rgba(51,51,51,1) 100%); 
border-radius: 20px;
    color: whitesmoke;
    font-size: 20px;
}

.input-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    
}

a {
    text-decoration: none;
}

.form_btn {
    margin-top: 20px;
    font-size: 20px;
    font-weight: 600;
    display: flex;
    flex-direction: row;
    gap: 15px;
    background-color: #000;
    color: white;
    border: none;
    background: none;
    align-self: flex-start;
    transition: .3s ease-in-out;
}

.form_btn:hover {
    gap: 25px;
}

.form_btn:disabled {
    opacity: 50%;
}

.isInvalid {
    color: rgba(255, 0, 0, 0.534);
    text-shadow: 0 0 80px rgba(255, 0, 0, 0.452);
    font-size: 18px;
    font-weight: 500;
    margin: 0;
}

</style>