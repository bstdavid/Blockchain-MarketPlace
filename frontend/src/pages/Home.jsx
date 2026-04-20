import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  Grid,
  Skeleton,
  Alert,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useWeb3 } from "../context/Web3Context";
import ProductCard from "../components/ProductCard";
import ProductCarousel from "../components/ProductCarousel";
import Footer from "../components/Footer";

export default function Home() {
  const { contract, adresaUser, mesaj } = useWeb3();
  const [produse, setProduse] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingProduse, setLoadingProduse] = useState(false);

  useEffect(() => {
    if (contract) incarcaProduse();
  }, [contract, adresaUser]);

  async function incarcaProduse() {
    setLoadingProduse(true);
    try {
      const lista = await contract.getToateProduseleDisponibile();
      console.log("Produse gasite:", lista);
      setProduse(lista);
    } catch (e) {
      console.error("Eroare produse:", e);
    }
    setLoadingProduse(false);
  }

  const produseFiltrate = produse.filter(
    (p) =>
      p.nume.toLowerCase().includes(search.toLowerCase()) ||
      p.marime.toLowerCase().includes(search.toLowerCase()),
  );

  const produseNoi = [...produse].slice(-4).reverse();

  return (
    <Box>
      {/* HERO */}
      <Box
        sx={{
          background: (theme) =>
            theme.palette.mode === "dark"
              ? "linear-gradient(135deg, #0A0A0A 0%, #1a1500 100%)"
              : "linear-gradient(135deg, #f5f5f5 0%, #e8e0c8 100%)",
          py: { xs: 6, md: 10 },
          px: { xs: 3, md: 8 },
          textAlign: "center",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography
          variant="h2"
          fontWeight={800}
          sx={{ fontSize: { xs: 32, md: 52 }, mb: 2 }}
        >
          Cumpără și vinde{" "}
          <Box component="span" color="primary.main">
            sneakers
          </Box>{" "}
          fără intermediari
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            mb: 4,
            fontSize: { xs: 14, md: 18 },
            maxWidth: 600,
            mx: "auto",
          }}
        >
          Marketplace descentralizat pe blockchain. Plăți securizate prin smart
          contract. Anonim. Fără comisioane ascunse.
        </Typography>

        {/* SEARCH */}
        <TextField
          placeholder="Caută după nume sau mărime..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ maxWidth: 500, width: "100%" }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="primary" />
              </InputAdornment>
            ),
            sx: { borderRadius: 3, backgroundColor: "background.paper" },
          }}
        />
      </Box>

      <Container maxWidth="xl" sx={{ py: 6 }}>
        {/* MESAJ GLOBAL */}
        {mesaj.text && (
          <Alert severity={mesaj.tip} sx={{ mb: 3, borderRadius: 2 }}>
            {mesaj.text}
          </Alert>
        )}

        {/* NU E CONECTAT */}
        {!adresaUser && (
          <Alert severity="info" sx={{ mb: 4, borderRadius: 2 }}>
            Conectează-te cu MetaMask din navbar pentru a cumpăra sau vinde
            produse.
          </Alert>
        )}

        {/* LOADING SKELETONS */}
        {loadingProduse && (
          <Grid container spacing={3}>
            {[1, 2, 3, 4].map((i) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                <Skeleton
                  variant="rectangular"
                  height={220}
                  sx={{ borderRadius: 3 }}
                />
                <Skeleton variant="text" sx={{ mt: 1 }} />
                <Skeleton variant="text" width="60%" />
              </Grid>
            ))}
          </Grid>
        )}

        {/* CARUSEL PRODUSE NOI */}
        {!loadingProduse && produseNoi.length > 0 && !search && (
          <ProductCarousel
            produse={produseNoi}
            titlu="🔥 Adăugate recent"
            onRefresh={incarcaProduse}
          />
        )}

        {/* TOATE PRODUSELE */}
        {!loadingProduse && (
          <>
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{
                mb: 3,
                pl: 1,
                borderLeft: "3px solid",
                borderColor: "primary.main",
              }}
            >
              {search ? `Rezultate pentru "${search}"` : "Toate produsele"}
            </Typography>

            {produseFiltrate.length === 0 ? (
              <Box sx={{ textAlign: "center", py: 8 }}>
                <Typography variant="h6" color="text.secondary">
                  {search
                    ? "Nu am găsit niciun produs."
                    : "Nu există produse disponibile momentan."}
                </Typography>
              </Box>
            ) : (
              <Grid container spacing={3}>
                {produseFiltrate.map((produs, index) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                    <ProductCard produs={produs} onRefresh={incarcaProduse} />
                  </Grid>
                ))}
              </Grid>
            )}
          </>
        )}
      </Container>

      <Footer />
    </Box>
  );
}
