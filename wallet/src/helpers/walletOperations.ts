import { useRouter } from 'vue-router';
import { createBeekeeper } from './beekeeperSession'

export async function createWallet(walletName: string, walletPassword: string) {
  try {
    const beekeeperSession = await createBeekeeper()
    const { wallet } = await beekeeperSession.createWallet(walletName, walletPassword);
    // const index = beekeeperSession.listWallets().findIndex(wallet => wallet.name == walletName)
    // beekeeperSession.listWallets()[index].unlock(walletPassword);
    console.log(beekeeperSession.listWallets())
    alert("Utworzono portfel: " + walletName )
  } catch (error) {
    throw error
  }
}