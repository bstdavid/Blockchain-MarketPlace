import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const REGULI = [
  {
    tip: "info",
    text: "SneakerSwap este un marketplace descentralizat peer-to-peer pentru sneakers second-hand.",
  },
  {
    tip: "info",
    text: "Plățile sunt gestionate de un smart contract pe blockchain — nimeni nu poate accesa banii tăi.",
  },
  {
    tip: "info",
    text: "Ai nevoie de MetaMask instalat și conectat pentru a cumpăra sau vinde.",
  },
  {
    tip: "warning",
    text: "Platforma NU verifică autenticitatea produselor. Cumperi pe propria răspundere.",
  },
  {
    tip: "warning",
    text: "Platforma NU garantează conținutul coletului. Eventualele daune cauzate de curier nu sunt responsabilitatea noastră.",
  },
  {
    tip: "warning",
    text: "Nu există sistem de retur. Odată confirmată livrarea, tranzacția este finală.",
  },
  {
    tip: "warning",
    text: "Dacă vânzătorul nu introduce AWB în 30 de zile, banii se întorc automat la cumpărător.",
  },
  {
    tip: "info",
    text: "Identitatea utilizatorilor este reprezentată doar prin adresa portofelului — platformă anonimă.",
  },
];

export default function WelcomePopup({ onClose }) {
  return (
    <Dialog
      open={true}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          border: "1px solid",
          borderColor: "primary.main",
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h5" fontWeight={700}>
          👟 Bine ai venit pe SneakerSwap
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Citește cu atenție regulile platformei înainte să continui
        </Typography>
      </DialogTitle>

      <Divider sx={{ borderColor: "primary.main", opacity: 0.3 }} />

      <DialogContent sx={{ pt: 2 }}>
        <List dense disablePadding>
          {REGULI.map((regula, index) => (
            <ListItem
              key={index}
              alignItems="flex-start"
              sx={{ px: 0, py: 0.5 }}
            >
              <ListItemIcon sx={{ minWidth: 36, mt: 0.3 }}>
                {regula.tip === "warning" ? (
                  <WarningAmberIcon fontSize="small" color="warning" />
                ) : (
                  <CheckCircleOutlineIcon fontSize="small" color="primary" />
                )}
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography
                    variant="body2"
                    color={
                      regula.tip === "warning" ? "warning.main" : "text.primary"
                    }
                  >
                    {regula.text}
                  </Typography>
                }
              />
            </ListItem>
          ))}
        </List>

        <Box
          sx={{
            mt: 2,
            p: 2,
            borderRadius: 2,
            backgroundColor: "warning.main",
            opacity: 0.9,
          }}
        >
          <Typography variant="body2" fontWeight={700} color="#000">
            ⚠️ Prin apăsarea butonului "Am înțeles și accept" confirmi că ai
            citit și ești de acord cu toate regulile de mai sus.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          size="large"
          onClick={onClose}
          sx={{ fontWeight: 700, py: 1.5 }}
        >
          Am înțeles și accept
        </Button>
      </DialogActions>
    </Dialog>
  );
}
