import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Chip,
  TextField,
  Alert,
  Divider,
  Grid,
  Tabs,
  Tab,
} from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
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

function ProdusCard({ produs, onRefresh }) {
  const { marcheazaTrimis, loading } = useWeb3();
  const [awb, setAwb] = useState("");
  const [showAwb, setShowAwb] = useState(false);
  const status = STATUS_CONFIG[Number(produs.status)] || STATUS_CONFIG[0];
  const pretEth = ethers.formatEther(produs.pret);

  async function handleTrimis() {
    if (!awb) return;
    const ok = await marcheazaTrimis(produs.id, awb);
    if (ok) {
      setAwb("");
      setShowAwb(false);
      onRefresh();
    }
  }

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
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
          width: { xs: "100%", sm: 180 },
          height: { xs: 200, sm: "auto" },
          objectFit: "cover",
          flexShrink: 0,
        }}
      />

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <CardContent sx={{ pb: 1 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              mb: 1,
            }}
          >
            <Typography variant="h6" fontWeight={700}>
              {produs.nume}
            </Typography>
            <Chip
              label={status.label}
              color={status.color}
              size="small"
              sx={{ ml: 1 }}
            />
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            Mărime: <strong>{produs.marime}</strong>
          </Typography>

          <Typography
            variant="h6"
            fontWeight={800}
            color="primary.main"
            sx={{ mb: 1 }}
          >
            {parseFloat(pretEth).toFixed(4)} ETH
          </Typography>

          <Divider sx={{ my: 1 }} />

          {Number(produs.status) === 0 && (
            <Typography variant="body2" color="text.secondary">
              Produsul tău este listat și vizibil pentru cumpărători.
            </Typography>
          )}

          {Number(produs.status) === 1 && (
            <Alert severity="warning" sx={{ borderRadius: 2, py: 0.5 }}>
              Cineva a cumpărat acest produs! Introdu AWB-ul pentru a confirma
              că l-ai trimis.
            </Alert>
          )}

          {Number(produs.status) === 2 && (
            <Box>
              <Alert severity="info" sx={{ borderRadius: 2, py: 0.5, mb: 1 }}>
                Produsul este în tranzit.
              </Alert>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <LocalShippingIcon fontSize="small" color="info" />
                <Typography variant="body2" color="text.secondary">
                  AWB: <strong>{produs.awb}</strong>
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Deadline livrare:{" "}
                {new Date(Number(produs.deadline) * 1000).toLocaleDateString(
                  "ro-RO",
                )}
              </Typography>
            </Box>
          )}

          {Number(produs.status) === 3 && (
            <Alert severity="success" sx={{ borderRadius: 2, py: 0.5 }}>
              Produs livrat! Banii au fost transferați în balanța ta.
            </Alert>
          )}

          {Number(produs.status) === 4 && (
            <Alert severity="error" sx={{ borderRadius: 2, py: 0.5 }}>
              Banii au fost returnați cumpărătorului.
            </Alert>
          )}
        </CardContent>

        {Number(produs.status) === 1 && (
          <CardActions
            sx={{
              px: 2,
              pb: 2,
              flexDirection: "column",
              alignItems: "stretch",
              gap: 1,
            }}
          >
            {!showAwb ? (
              <Button
                variant="contained"
                color="primary"
                onClick={() => setShowAwb(true)}
                startIcon={<LocalShippingIcon />}
                sx={{ fontWeight: 700 }}
              >
                Introdu AWB
              </Button>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  Introdu AWB-ul coletului trimis (acceptat pentru demonstrație)
                </Typography>
                <TextField
                  placeholder="ex: FAN123456789"
                  value={awb}
                  onChange={(e) => setAwb(e.target.value)}
                  size="small"
                  fullWidth
                />
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleTrimis}
                    disabled={!awb || loading}
                    fullWidth
                    sx={{ fontWeight: 700 }}
                  >
                    {loading ? "Se procesează..." : "Confirmă trimiterea"}
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => setShowAwb(false)}
                  >
                    Anulează
                  </Button>
                </Box>
              </Box>
            )}
          </CardActions>
        )}
      </Box>
    </Card>
  );
}

export default function ProduseleMele() {
  const { contract, adresaUser, mesaj } = useWeb3();
  const [produse, setProduse] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (contract && adresaUser) incarcaProduse();
  }, [contract, adresaUser]);

  async function incarcaProduse() {
    setLoading(true);
    try {
      const total = await contract.numarProduse();
      const lista = [];
      for (let i = 0; i < total; i++) {
        const p = await contract.getProdus(i);
        if (p.vanzator.toLowerCase() === adresaUser.toLowerCase()) {
          lista.push(p);
        }
      }
      setProduse(lista);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }

  const produseActive = produse.filter((p) => Number(p.status) <= 2);
  const produseFinalizate = produse.filter((p) => Number(p.status) > 2);

  if (!adresaUser) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="warning" sx={{ borderRadius: 2 }}>
          Trebuie să te conectezi cu MetaMask pentru a vedea produsele tale.
        </Alert>
      </Container>
    );
  }

  return (
    <Box>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" fontWeight={800} sx={{ mb: 1 }}>
          Produsele mele
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Gestionează produsele listate și introduce AWB-urile pentru comenzile
          primite.
        </Typography>

        {mesaj.text && (
          <Alert severity={mesaj.tip} sx={{ mb: 3, borderRadius: 2 }}>
            {mesaj.text}
          </Alert>
        )}

        {loading && (
          <Typography color="text.secondary">
            Se încarcă produsele...
          </Typography>
        )}

        {!loading && produse.length === 0 && (
          <Alert severity="info" sx={{ borderRadius: 2 }}>
            Nu ai niciun produs listat.
          </Alert>
        )}

        {!loading && produse.length > 0 && (
          <>
            <Tabs
              value={tab}
              onChange={(e, v) => setTab(v)}
              sx={{ mb: 3, borderBottom: "1px solid", borderColor: "divider" }}
              textColor="primary"
              indicatorColor="primary"
            >
              <Tab label={`Active (${produseActive.length})`} />
              <Tab label={`Finalizate (${produseFinalizate.length})`} />
            </Tabs>

            <Grid container spacing={3}>
              {(tab === 0 ? produseActive : produseFinalizate).map(
                (produs, index) => (
                  <Grid item xs={12} key={index}>
                    <ProdusCard produs={produs} onRefresh={incarcaProduse} />
                  </Grid>
                ),
              )}
            </Grid>
          </>
        )}
      </Container>
      <Footer />
    </Box>
  );
}
