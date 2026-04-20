import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Alert,
  Grid,
  Divider,
  CardMedia,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import UndoIcon from "@mui/icons-material/Undo";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { ethers } from "ethers";
import { useWeb3 } from "../context/Web3Context";
import Footer from "../components/Footer";

const STATUS_CONFIG = {
  0: { label: "Disponibil", color: "success" },
  1: { label: "Cumpărat", color: "warning" },
  2: { label: "Trimis", color: "info" },
  3: { label: "Livrat", color: "default" },
  4: { label: "Returnat", color: "error" },
  5: { label: "Expirat", color: "error" },
};

const PLACEHOLDER = "https://placehold.co/400x300?text=No+Image";

const ACTIUNI_OWNER = [
  "Confirma livrarea → banii merg la vânzător.",
  "Returnează banii → banii merg înapoi la cumpărător.",
  "Pauza contractul → nimeni nu mai poate cumpăra sau lista.",
  "Activează contractul → reia funcționarea normală.",
];

export default function Admin() {
  const {
    contract,
    adresaUser,
    isOwner,
    mesaj,
    loading,
    confirmaLivrare,
    returneazaBani,
    pauzeaza,
    activeaza,
  } = useWeb3();

  const [produse, setProduse] = useState([]);
  const [loadingProduse, setLoadingProduse] = useState(false);
  const [contractPauzat, setContractPauzat] = useState(false);
  const [soldContract, setSoldContract] = useState("0");
  const [filterStatus, setFilterStatus] = useState("toate");

  useEffect(() => {
    if (contract && isOwner) incarcaDate();
  }, [contract, isOwner]);

  async function incarcaDate() {
    setLoadingProduse(true);
    try {
      const total = await contract.numarProduse();
      const lista = [];
      for (let i = 0; i < total; i++) {
        const p = await contract.getProdus(i);
        lista.push(p);
      }
      setProduse(lista);
      const pauzat = await contract.pauzat();
      setContractPauzat(pauzat);
      const sold = await contract.getSoldContract();
      setSoldContract(ethers.formatEther(sold));
    } catch (e) {
      console.error(e);
    }
    setLoadingProduse(false);
  }

  async function handleConfirma(id) {
    const ok = await confirmaLivrare(id);
    if (ok) incarcaDate();
  }

  async function handleReturnare(id) {
    const ok = await returneazaBani(id);
    if (ok) incarcaDate();
  }

  async function handlePauza() {
    const ok = await pauzeaza();
    if (ok) setContractPauzat(true);
  }

  async function handleActiveaza() {
    const ok = await activeaza();
    if (ok) setContractPauzat(false);
  }

  const produsFiltrate = produse.filter((p) => {
    if (filterStatus === "toate") return true;
    if (filterStatus === "active") return Number(p.status) <= 2;
    if (filterStatus === "finalizate") return Number(p.status) > 2;
    return true;
  });

  if (!adresaUser) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="warning" sx={{ borderRadius: 2 }}>
          Conectează-te cu MetaMask pentru a accesa panoul de admin.
        </Alert>
      </Container>
    );
  }

  if (!isOwner) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          Nu ai acces la această pagină.
        </Alert>
      </Container>
    );
  }

  return (
    <Box>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" fontWeight={800} sx={{ mb: 1 }}>
          Panou Admin
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Gestionează tranzacțiile și starea contractului.
        </Typography>

        {mesaj.text && (
          <Alert severity={mesaj.tip} sx={{ mb: 3, borderRadius: 2 }}>
            {mesaj.text}
          </Alert>
        )}

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card
              elevation={0}
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
                p: 2,
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Sold contract
              </Typography>
              <Typography variant="h5" fontWeight={800} color="primary.main">
                {parseFloat(soldContract).toFixed(4)} ETH
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              elevation={0}
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
                p: 2,
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Total produse
              </Typography>
              <Typography variant="h5" fontWeight={800} color="primary.main">
                {produse.length}
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              elevation={0}
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
                p: 2,
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Tranzacții active
              </Typography>
              <Typography variant="h5" fontWeight={800} color="warning.main">
                {
                  produse.filter(
                    (p) => Number(p.status) === 1 || Number(p.status) === 2,
                  ).length
                }
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              elevation={0}
              sx={{
                border: "1px solid",
                borderColor: contractPauzat ? "error.main" : "success.main",
                borderRadius: 3,
                p: 2,
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Status contract
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mt: 0.5,
                }}
              >
                <Chip
                  label={contractPauzat ? "Pauzat" : "Activ"}
                  color={contractPauzat ? "error" : "success"}
                  size="small"
                />
                <Button
                  size="small"
                  variant="outlined"
                  color={contractPauzat ? "success" : "error"}
                  onClick={contractPauzat ? handleActiveaza : handlePauza}
                  disabled={loading}
                  startIcon={contractPauzat ? <PlayArrowIcon /> : <PauseIcon />}
                >
                  {contractPauzat ? "Activează" : "Pauza"}
                </Button>
              </Box>
            </Card>
          </Grid>
        </Grid>

        <Card
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "warning.main",
            borderRadius: 3,
            p: 3,
            mb: 4,
          }}
        >
          <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1.5 }}>
            ⚠️ Acțiunile tale ca owner
          </Typography>
          <Grid container spacing={1}>
            {ACTIUNI_OWNER.map((actiune, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Typography variant="body2" color="text.secondary">
                  • {actiune}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Card>

        <Box sx={{ display: "flex", gap: 1, mb: 3, flexWrap: "wrap" }}>
          {["toate", "active", "finalizate"].map((f) => (
            <Button
              key={f}
              variant={filterStatus === f ? "contained" : "outlined"}
              color="primary"
              size="small"
              onClick={() => setFilterStatus(f)}
              sx={{ textTransform: "capitalize" }}
            >
              {f}
            </Button>
          ))}
        </Box>

        {loadingProduse && (
          <Typography color="text.secondary">
            Se încarcă produsele...
          </Typography>
        )}

        {!loadingProduse && produsFiltrate.length === 0 && (
          <Alert severity="info" sx={{ borderRadius: 2 }}>
            Nu există produse în această categorie.
          </Alert>
        )}

        <Grid container spacing={3}>
          {produsFiltrate.map((produs, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card
                elevation={0}
                sx={{
                  border: "1px solid",
                  borderColor:
                    Number(produs.status) === 1 || Number(produs.status) === 2
                      ? "warning.main"
                      : "divider",
                  borderRadius: 3,
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  overflow: "hidden",
                }}
              >
                <CardMedia
                  component="img"
                  image={produs.pozaURL || PLACEHOLDER}
                  alt={produs.nume}
                  onError={(e) => (e.target.src = PLACEHOLDER)}
                  sx={{
                    width: { xs: "100%", sm: 140 },
                    height: { xs: 160, sm: "auto" },
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                />

                <Box sx={{ flex: 1 }}>
                  <CardContent sx={{ pb: 1 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mb: 1,
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={700}>
                        {produs.nume}
                      </Typography>
                      <Chip
                        label={STATUS_CONFIG[Number(produs.status)]?.label}
                        color={STATUS_CONFIG[Number(produs.status)]?.color}
                        size="small"
                      />
                    </Box>

                    <Typography variant="body2" color="text.secondary">
                      ID: <strong>#{Number(produs.id)}</strong> · Mărime:{" "}
                      <strong>{produs.marime}</strong>
                    </Typography>

                    <Typography
                      variant="body2"
                      color="primary.main"
                      fontWeight={700}
                    >
                      {parseFloat(ethers.formatEther(produs.pret)).toFixed(4)}{" "}
                      ETH
                    </Typography>

                    <Divider sx={{ my: 1 }} />

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                    >
                      Vânzător: {produs.vanzator.slice(0, 8)}...
                      {produs.vanzator.slice(-6)}
                    </Typography>

                    {Number(produs.status) >= 1 && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block"
                      >
                        Cumpărător: {produs.cumparator.slice(0, 8)}...
                        {produs.cumparator.slice(-6)}
                      </Typography>
                    )}

                    {produs.awb && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block"
                      >
                        AWB: <strong>{produs.awb}</strong>
                      </Typography>
                    )}
                  </CardContent>

                  {(Number(produs.status) === 1 ||
                    Number(produs.status) === 2) && (
                    <CardActions sx={{ px: 2, pb: 2, gap: 1 }}>
                      {Number(produs.status) === 2 && (
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          startIcon={<CheckCircleIcon />}
                          onClick={() => handleConfirma(produs.id)}
                          disabled={loading}
                          sx={{ fontWeight: 700 }}
                        >
                          Confirmă livrarea
                        </Button>
                      )}
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        startIcon={<UndoIcon />}
                        onClick={() => handleReturnare(produs.id)}
                        disabled={loading}
                      >
                        Returnează bani
                      </Button>
                    </CardActions>
                  )}
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </Box>
  );
}
