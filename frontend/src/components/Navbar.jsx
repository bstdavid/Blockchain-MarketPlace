import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Chip,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { useWeb3 } from "../context/Web3Context";

export default function Navbar({ isDark, toggleTheme }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { adresaUser, isOwner, balanta, conecteaza, retrageSold } = useWeb3();
  const location = useLocation();

  const navLinks = [
    { label: "Acasă", path: "/" },
    { label: "Listează", path: "/listeaza" },
    { label: "Produsele mele", path: "/produsele-mele" },
    ...(isOwner ? [{ label: "Admin", path: "/admin" }] : []),
  ];

  const adresaScurta = adresaUser
    ? `${adresaUser.slice(0, 6)}...${adresaUser.slice(-4)}`
    : null;

  const drawer = (
    <Box sx={{ width: 260, pt: 2 }} onClick={() => setDrawerOpen(false)}>
      <Typography
        variant="h6"
        sx={{ px: 2, pb: 2, fontWeight: 700, color: "primary.main" }}
      >
        👟 SneakerSwap
      </Typography>
      <Divider />
      <List>
        {navLinks.map((link) => (
          <ListItem key={link.path} disablePadding>
            <ListItemButton
              component={Link}
              to={link.path}
              selected={location.pathname === link.path}
              sx={{
                "&.Mui-selected": {
                  color: "primary.main",
                  fontWeight: 700,
                },
              }}
            >
              <ListItemText primary={link.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1 }}>
        {adresaUser ? (
          <>
            <Chip
              icon={<AccountBalanceWalletIcon />}
              label={adresaScurta}
              size="small"
              sx={{ justifyContent: "flex-start" }}
            />
            <Chip
              label={`${balanta} ETH`}
              size="small"
              color="primary"
              sx={{ justifyContent: "flex-start" }}
            />
            {parseFloat(balanta) > 0 && (
              <Button
                size="small"
                variant="outlined"
                color="primary"
                onClick={retrageSold}
              >
                Retrage sold
              </Button>
            )}
          </>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={conecteaza}
            startIcon={<AccountBalanceWalletIcon />}
            fullWidth
          >
            Conectează
          </Button>
        )}
        <IconButton onClick={toggleTheme} sx={{ alignSelf: "flex-start" }}>
          {isDark ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          borderBottom: "1px solid",
          borderColor: "divider",
          backdropFilter: "blur(10px)",
          backgroundColor: isDark
            ? "rgba(10,10,10,0.9)"
            : "rgba(255,255,255,0.9)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 4 } }}>
          {/* LOGO */}
          <Typography
            component={Link}
            to="/"
            variant="h6"
            sx={{
              fontWeight: 800,
              textDecoration: "none",
              color: "primary.main",
              letterSpacing: 1,
            }}
          >
            👟 SneakerSwap
          </Typography>

          {/* DESKTOP NAV */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 1 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.path}
                  component={Link}
                  to={link.path}
                  sx={{
                    color:
                      location.pathname === link.path
                        ? "primary.main"
                        : "text.secondary",
                    fontWeight: location.pathname === link.path ? 700 : 400,
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
          )}

          {/* DESKTOP DREAPTA */}
          {!isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton onClick={toggleTheme} size="small">
                {isDark ? (
                  <LightModeIcon fontSize="small" />
                ) : (
                  <DarkModeIcon fontSize="small" />
                )}
              </IconButton>

              {adresaUser ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Chip
                    icon={<AccountBalanceWalletIcon />}
                    label={adresaScurta}
                    size="small"
                    variant="outlined"
                    color="primary"
                  />
                  <Chip
                    label={`${parseFloat(balanta).toFixed(3)} ETH`}
                    size="small"
                    color="primary"
                  />
                  {parseFloat(balanta) > 0 && (
                    <Button
                      size="small"
                      variant="outlined"
                      color="primary"
                      onClick={retrageSold}
                    >
                      Retrage
                    </Button>
                  )}
                </Box>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={conecteaza}
                  startIcon={<AccountBalanceWalletIcon />}
                  size="small"
                >
                  Conectează MetaMask
                </Button>
              )}
            </Box>
          )}

          {/* MOBILE HAMBURGER */}
          {isMobile && (
            <IconButton onClick={() => setDrawerOpen(true)} color="inherit">
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        {drawer}
      </Drawer>
    </>
  );
}
