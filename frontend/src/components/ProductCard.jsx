import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  Tooltip,
} from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { ethers } from "ethers";
import { useWeb3 } from "../context/Web3Context";

const STATUS_CONFIG = {
  0: { label: "Disponibil", color: "success" },
  1: { label: "Cumpărat", color: "warning" },
  2: { label: "Trimis", color: "info" },
  3: { label: "Livrat", color: "default" },
  4: { label: "Returnat", color: "error" },
  5: { label: "Expirat", color: "error" },
};

const PLACEHOLDER = "https://placehold.co/400x300?text=No+Image";

export default function ProductCard({ produs, onRefresh }) {
  const { adresaUser, cumpara, loading } = useWeb3();

  const isVanzator =
    adresaUser && produs.vanzator.toLowerCase() === adresaUser.toLowerCase();

  const pretEth = ethers.formatEther(produs.pret);
  const status = STATUS_CONFIG[produs.status] || STATUS_CONFIG[0];

  async function handleCumpara() {
    const ok = await cumpara(produs.id, produs.pret);
    if (ok && onRefresh) onRefresh();
  }

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          borderColor: "primary.main",
        },
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* IMAGINE */}
      <CardMedia
        component="img"
        height={220}
        image={produs.pozaURL || PLACEHOLDER}
        alt={produs.nume}
        onError={(e) => (e.target.src = PLACEHOLDER)}
        sx={{ objectFit: "cover" }}
      />

      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        {/* NUME + STATUS */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 1,
          }}
        >
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{ fontSize: 16, lineHeight: 1.3 }}
          >
            {produs.nume}
          </Typography>
          <Chip
            label={status.label}
            color={status.color}
            size="small"
            sx={{ ml: 1, flexShrink: 0 }}
          />
        </Box>

        {/* MARIME */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Mărime: <strong>{produs.marime}</strong>
        </Typography>

        {/* VANZATOR */}
        <Tooltip title={produs.vanzator} placement="top">
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 1.5, cursor: "default", fontSize: 12 }}
          >
            Vânzător: {produs.vanzator.slice(0, 6)}...
            {produs.vanzator.slice(-4)}
            {isVanzator && (
              <Chip
                label="Tu"
                size="small"
                color="primary"
                sx={{ ml: 1, height: 16, fontSize: 10 }}
              />
            )}
          </Typography>
        </Tooltip>

        {/* ICONITE INFO */}
        <Box sx={{ display: "flex", gap: 2, mb: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <LocalShippingIcon sx={{ fontSize: 14, color: "text.secondary" }} />
            <Typography variant="caption" color="text.secondary">
              Livrare prin curier
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <CheckCircleIcon sx={{ fontSize: 14, color: "text.secondary" }} />
            <Typography variant="caption" color="text.secondary">
              Escrow
            </Typography>
          </Box>
        </Box>

        {/* EXPIRA */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <AccessTimeIcon sx={{ fontSize: 12, color: "text.secondary" }} />
          <Typography variant="caption" color="text.secondary">
            Expiră:{" "}
            {new Date(Number(produs.expiraLa) * 1000).toLocaleDateString(
              "ro-RO",
            )}
          </Typography>
        </Box>
      </CardContent>

      {/* PRET + BUTON */}
      <CardActions
        sx={{
          px: 2,
          pb: 2,
          pt: 0,
          flexDirection: "column",
          alignItems: "stretch",
          gap: 1,
        }}
      >
        <Typography variant="h5" fontWeight={800} color="primary.main">
          {parseFloat(pretEth).toFixed(4)} ETH
        </Typography>

        {!adresaUser && (
          <Typography
            variant="caption"
            color="text.secondary"
            textAlign="center"
          >
            Conectează MetaMask pentru a cumpăra
          </Typography>
        )}

        {adresaUser && !isVanzator && Number(produs.status) === 0 && (
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleCumpara}
            disabled={loading}
            sx={{ fontWeight: 700 }}
          >
            Cumpără acum
          </Button>
        )}

        {isVanzator && (
          <Button
            variant="outlined"
            color="primary"
            fullWidth
            disabled
            sx={{ fontWeight: 600 }}
          >
            Produsul tău
          </Button>
        )}
      </CardActions>
    </Card>
  );
}
