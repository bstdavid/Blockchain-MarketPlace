import { createContext, useContext, useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../contractConfig";

const Web3Context = createContext();

export function Web3Provider({ children }) {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [adresaUser, setAdresaUser] = useState(null);
  const [ownerAdresa, setOwnerAdresa] = useState(null);
  const [balanta, setBalanta] = useState("0");
  const [loading, setLoading] = useState(false);
  const [mesaj, setMesaj] = useState({ text: "", tip: "" });

  const isOwner =
    adresaUser &&
    ownerAdresa &&
    adresaUser.toLowerCase() === ownerAdresa.toLowerCase();

  function showMesaj(text, tip = "success") {
    setMesaj({ text, tip });
    setTimeout(() => setMesaj({ text: "", tip: "" }), 4000);
  }

  async function conecteaza() {
    if (!window.ethereum) {
      showMesaj("Instalează MetaMask!", "error");
      return;
    }
    try {
      const _provider = new ethers.BrowserProvider(window.ethereum);
      await _provider.send("eth_requestAccounts", []);
      const _signer = await _provider.getSigner();
      const _adresa = await _signer.getAddress();
      const _contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        _signer,
      );
      const _owner = await _contract.owner();

      setProvider(_provider);
      setSigner(_signer);
      setContract(_contract);
      setAdresaUser(_adresa);
      setOwnerAdresa(_owner);

      await refreshBalanta(_contract, _adresa);
      showMesaj("Conectat cu succes!", "success");
    } catch (e) {
      showMesaj("Eroare la conectare: " + (e.message || e), "error");
    }
  }

  async function refreshBalanta(c, adresa) {
    try {
      const b = await (c || contract).getBalanta(adresa || adresaUser);
      setBalanta(ethers.formatEther(b));
    } catch (e) {
      console.error(e);
    }
  }

  async function getProduse() {
    try {
      const lista = await contract.getToateProduseleDisponibile();
      return lista;
    } catch (e) {
      console.error(e);
      return [];
    }
  }

  async function listeazaProdus(nume, marime, pret, pozaURL) {
    setLoading(true);
    try {
      const pretWei = ethers.parseEther(pret);
      const tx = await contract.listeazaProdus(nume, marime, pretWei, pozaURL);
      await tx.wait();
      showMesaj("Produs listat cu succes!");
      return true;
    } catch (e) {
      showMesaj("Eroare: " + (e.reason || e.message), "error");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function cumpara(id, pretWei) {
    setLoading(true);
    try {
      const tx = await contract.cumpara(id, { value: pretWei });
      await tx.wait();
      showMesaj("Produs cumpărat cu succes!");
      await refreshBalanta();
      return true;
    } catch (e) {
      showMesaj("Eroare: " + (e.reason || e.message), "error");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function marcheazaTrimis(id, awb) {
    setLoading(true);
    try {
      // MOCK: în teorie AWB-ul e verificat prin API FanCourier, m am gandit, dar nu prea ai cum sa ... demonstrezi nu ?
      const tx = await contract.marcheazaTrimis(id, awb);
      await tx.wait();
      showMesaj("AWB introdus cu succes!");
      return true;
    } catch (e) {
      showMesaj("Eroare: " + (e.reason || e.message), "error");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function confirmaLivrare(id) {
    setLoading(true);
    try {
      const tx = await contract.confirmaLivrare(id);
      await tx.wait();
      showMesaj("Livrare confirmată! Banii au mers la vânzător.");
      await refreshBalanta();
      return true;
    } catch (e) {
      showMesaj("Eroare: " + (e.reason || e.message), "error");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function returneazaBani(id) {
    setLoading(true);
    try {
      const tx = await contract.returneazaBani(id);
      await tx.wait();
      showMesaj("Banii au fost returnați cumpărătorului!");
      return true;
    } catch (e) {
      showMesaj("Eroare: " + (e.reason || e.message), "error");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function retrageSold() {
    setLoading(true);
    try {
      const tx = await contract.retrageSold();
      await tx.wait();
      showMesaj("Sold retras cu succes!");
      await refreshBalanta();
      return true;
    } catch (e) {
      showMesaj("Eroare: " + (e.reason || e.message), "error");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function pauzeaza() {
    setLoading(true);
    try {
      const tx = await contract.pauzeaza();
      await tx.wait();
      showMesaj("Contract pauzat!");
      return true;
    } catch (e) {
      showMesaj("Eroare: " + (e.reason || e.message), "error");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function activeaza() {
    setLoading(true);
    try {
      const tx = await contract.activeaza();
      await tx.wait();
      showMesaj("Contract activat!");
      return true;
    } catch (e) {
      showMesaj("Eroare: " + (e.reason || e.message), "error");
      return false;
    } finally {
      setLoading(false);
    }
  }

  return (
    <Web3Context.Provider
      value={{
        provider,
        signer,
        contract,
        adresaUser,
        ownerAdresa,
        isOwner,
        balanta,
        loading,
        mesaj,
        conecteaza,
        refreshBalanta,
        getProduse,
        listeazaProdus,
        cumpara,
        marcheazaTrimis,
        confirmaLivrare,
        returneazaBani,
        retrageSold,
        pauzeaza,
        activeaza,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  return useContext(Web3Context);
}
