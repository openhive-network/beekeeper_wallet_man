import { useRouter } from 'vue-router';
import { createBeekeeper } from './beekeeperSession'

export async function createWallet(walletName: string, walletPassword: string, session: any) {
  try {
    const { wallet } = await session.createWallet(walletName, walletPassword);
    session.openWallet(walletName).unlock(walletPassword)
    alert("Utworzono portfel: " + walletName )
  } catch (error) {
    throw error
  }
}