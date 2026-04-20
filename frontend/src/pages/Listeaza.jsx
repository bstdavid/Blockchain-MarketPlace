import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardMedia,
  Alert,
  InputAdornment,
  Divider,
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import SellIcon from "@mui/icons-material/Sell";
import { useWeb3 } from "../context/Web3Context";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const REGULI_LISTARE = [
  "Produsul trebuie să fie real și în starea descrisă.",
  "Ești responsabil pentru trimiterea coletului după cumpărare.",
  "Trebuie să introduci un AWB valid în maxim 30 de zile după cumpărare.",
  "Dacă nu introduci AWB în 30 de zile, banii se întorc automat la cumpărător.",
  "Odată listat, prețul nu poate fi modificat.",
  "Platforma nu verifică autenticitatea produselor.",
];

export default function Listeaza() {
  const { adresaUser, listeazaProdus, mesaj, loading } = useWeb3();
  const navigate = useNavigate();

  const [nume, setNume] = useState("");
  const [marime, setMarime] = useState("");
  const [pret, setPret] = useState("");
  const [pozaURL, setPozaURL] = useState("");
  const [preview, setPreview] = useState(false);

  async function handleListeaza() {
    if (!nume || !marime || !pret || !pozaURL) return;
    const ok = await listeazaProdus(nume, marime, pret, pozaURL);
    if (ok) {
      setTimeout(() => navigate("/produsele-mele"), 1500);
    }
  }

  const formValid = nume && marime && pret && pozaURL && parseFloat(pret) > 0;

  if (!adresaUser) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="warning" sx={{ borderRadius: 2 }}>
          Trebuie să te conectezi cu MetaMask pentru a lista un produs.
        </Alert>
      </Container>
    );
  }

  return (
    <Box>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* TITLU */}
        <Typography variant="h4" fontWeight={800} sx={{ mb: 1 }}>
          Listează un produs
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Completează formularul de mai jos pentru a-ți lista sneakers-ii pe
          blockchain.
        </Typography>

        {mesaj.text && (
          <Alert severity={mesaj.tip} sx={{ mb: 3, borderRadius: 2 }}>
            {mesaj.text}
          </Alert>
        )}

        <Box
          sx={{
            display: "flex",
            gap: 4,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* FORMULAR */}
          <Box sx={{ flex: 1 }}>
            <Card
              elevation={0}
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
                p: 3,
              }}
            >
              <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
                Detalii produs
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                <TextField
                  label="Nume produs"
                  placeholder="ex: Nike Air Max 90"
                  value={nume}
                  onChange={(e) => setNume(e.target.value)}
                  fullWidth
                  inputProps={{ maxLength: 100 }}
                  helperText={`${nume.length}/100 caractere`}
                />

                <TextField
                  label="Mărime"
                  placeholder="ex: 42, 42.5, US 9"
                  value={marime}
                  onChange={(e) => setMarime(e.target.value)}
                  fullWidth
                />

                <TextField
                  label="Preț"
                  placeholder="ex: 0.5"
                  value={pret}
                  onChange={(e) => setPret(e.target.value)}
                  fullWidth
                  type="number"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">ETH</InputAdornment>
                    ),
                  }}
                  helperText="Prețul în ETH. Nu poate fi modificat după listare."
                />

                <TextField
                  label="URL poză"
                  placeholder="https://..."
                  value={pozaURL}
                  onChange={(e) => {
                    setPozaURL(e.target.value);
                    setPreview(false);
                  }}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AddPhotoAlternateIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  helperText="Link direct către imaginea produsului"
                />

                {/* PREVIEW POZA */}
                {pozaURL && (
                  <Box>
                    <Button
                      size="small"
                      variant="text"
                      color="primary"
                      onClick={() => setPreview(!preview)}
                    >
                      {preview ? "Ascunde preview" : "Arată preview poză"}
                    </Button>
                    {preview && (
                      <Box
                        sx={{
                          mt: 1,
                          borderRadius: 2,
                          overflow: "hidden",
                          border: "1px solid",
                          borderColor: "divider",
                        }}
                      >
                        <CardMedia
                          component="img"
                          image={pozaURL}
                          alt="Preview"
                          sx={{ height: 200, objectFit: "cover" }}
                          onError={(e) =>
                            (e.target.src =
                              "https://placehold.co/400x200?text=URL+invalid")
                          }
                        />
                      </Box>
                    )}
                  </Box>
                )}

                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                  disabled={!formValid || loading}
                  onClick={handleListeaza}
                  startIcon={<SellIcon />}
                  sx={{ py: 1.5, fontWeight: 700, mt: 1 }}
                >
                  {loading ? "Se procesează..." : "Listează pe blockchain"}
                </Button>
              </Box>
            </Card>
          </Box>

          {/* REGULI */}
          <Box sx={{ width: { xs: "100%", md: 320 } }}>
            <Card
              elevation={0}
              sx={{
                border: "1px solid",
                borderColor: "warning.main",
                borderRadius: 3,
                p: 3,
              }}
            >
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                ⚠️ Înainte să listezi
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {REGULI_LISTARE.map((regula, index) => (
                  <Box
                    key={index}
                    sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}
                  >
                    <Typography
                      color="warning.main"
                      sx={{ flexShrink: 0, fontWeight: 700 }}
                    >
                      {index + 1}.
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {regula}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Card>
          </Box>
        </Box>
      </Container>
      <Footer />
    </Box>
  );
}
