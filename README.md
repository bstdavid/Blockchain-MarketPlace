# 👟 SneakerSwap — Blockchain Marketplace

Marketplace descentralizat peer-to-peer pentru sneakers second-hand, construit pe Ethereum cu Smart Contracts în Solidity.

---

## 🚀 Cum pornești proiectul

### 1. Clonează repo-ul

```bash
git clone https://github.com/bstdavid/Blockchain-Marketplace
cd Blockchain-Marketplace
```

### 2. Instalează dependințele

```bash
npm install
cd frontend
npm install
cd ..
```

### 3. Pornește blockchain-ul local

```bash
npx hardhat node
```

Lasă acest terminal deschis tot timpul!

### 4. Deployează contractul (terminal nou)

```bash
npx hardhat run scripts/deploy.js --network localhost
```

Adresa contractului se actualizează automat în `contractConfig.js`.

### 5. Adaugă produse de test

```bash
npx hardhat run scripts/addMockData.js --network localhost
```

### 6. Pornește aplicația (terminal nou)

```bash
cd frontend
npm start
```

Aplicația rulează pe **http://localhost:3000**

---

## 🦊 Configurare MetaMask

### Instalare

Mergi pe [metamask.io](https://metamask.io) și instalează extensia pentru browser.

### Adaugă rețeaua Hardhat Local

În MetaMask → Settings → Networks → Add Network:
