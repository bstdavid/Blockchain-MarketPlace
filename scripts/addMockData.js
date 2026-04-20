const hre = require("hardhat");

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const MOCK_PRODUSE = [
  {
    nume: "Nike Air Max 90",
    marime: "42",
    pret: "500000000000000000",
    pozaURL:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/awjogtnt8grqnzpzakyf/air-max-90-shoes-kRsBnD.png",
  },
  {
    nume: "Adidas Yeezy Boost 350",
    marime: "43",
    pret: "1200000000000000000",
    pozaURL:
      "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/fbaf991a78bc4896a3e9ad7800abcec6_9366/Yeezy_Boost_350_V2_Shoes_White_EG7492_01_standard.jpg",
  },
  {
    nume: "Jordan 1 Retro High OG",
    marime: "41",
    pret: "800000000000000000",
    pozaURL:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/i1-665455a5-45de-40fb-945f-c1852b82400d/air-jordan-1-retro-high-og-shoes-X5pM8G.png",
  },
  {
    nume: "New Balance 550",
    marime: "44",
    pret: "300000000000000000",
    pozaURL:
      "https://nb.scene7.com/is/image/NB/bb550wt1_nb_02_i?$pdpflexf2$&qlt=80&fmt=webp&wid=880&hei=880",
  },
  {
    nume: "Converse Chuck Taylor",
    marime: "42",
    pret: "150000000000000000",
    pozaURL:
      "https://www.converse.com/dw/image/v2/BCZC_PRD/on/demandware.static/-/Sites-cnv-master-catalog/default/dw6f3b5a46/images/a_108/M9160_A_108X1.jpg",
  },
  {
    nume: "Puma Suede Classic",
    marime: "43",
    pret: "200000000000000000",
    pozaURL:
      "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/374915/01/sv01/fnd/EEA/fmt/png",
  },
];

async function main() {
  const signers = await hre.ethers.getSigners();
  const abi =
    require("../artifacts/contracts/Marketplace.sol/MarketplaceSecondHand.json").abi;

  console.log("Se adaugă produse mock...");

  for (let i = 0; i < MOCK_PRODUSE.length; i++) {
    const p = MOCK_PRODUSE[i];
    const signer = signers[i % signers.length];

    const contract = new hre.ethers.Contract(CONTRACT_ADDRESS, abi, signer);

    try {
      const tx = await contract.listeazaProdus(
        p.nume,
        p.marime,
        p.pret,
        p.pozaURL,
      );
      await tx.wait();
      console.log(`✅ Listat: ${p.nume}`);
    } catch (e) {
      console.error(`❌ Eroare la ${p.nume}:`, e.message);
    }
  }

  console.log("✅ Toate produsele mock au fost adăugate!");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
