import { Box, Typography, Divider, Link, Grid } from "@mui/material";

const FOOTER_LINKS = [
  {
    titlu: "Platformă",
    linkuri: [
      { label: "Cum funcționează", href: "#" },
      { label: "Termeni și condiții", href: "#" },
      { label: "Politică de confidențialitate", href: "#" },
    ],
  },
  {
    titlu: "Ajutor",
    linkuri: [
      { label: "FAQ", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Raportează un abuz", href: "#" },
    ],
  },
  {
    titlu: "Blockchain",
    linkuri: [
      { label: "Verifică contractul", href: "#" },
      { label: "Cum folosești MetaMask", href: "#" },
      { label: "Ce este Ethereum", href: "#" },
    ],
  },
];

const DISCLAIMER =
  "Ca si concept, cool, dar daca introduci ... factorul uman, lasa de dorit, dar pentru acest proiect chiar e okay";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 8,
        borderTop: "1px solid",
        borderColor: "divider",
        pt: 6,
        pb: 4,
        px: { xs: 3, md: 8 },
      }}
    >
      <Grid container spacing={4} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <Typography
            variant="h6"
            fontWeight={800}
            color="primary.main"
            sx={{ mb: 1 }}
          >
            👟 SS
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.7 }}
          >
            Un marketplace in teorie.
          </Typography>
        </Grid>

        {FOOTER_LINKS.map((sectiune) => (
          <Grid item xs={6} md={2} key={sectiune.titlu}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>
              {sectiune.titlu}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
              {sectiune.linkuri.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  underline="none"
                  sx={{
                    fontSize: 13,
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" },
                    transition: "color 0.2s",
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          </Grid>
        ))}

        <Grid item xs={12} md={3}>
          <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>
            ⚠️ Atentie
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ lineHeight: 1.7 }}
          >
            {DISCLAIMER}
          </Typography>
        </Grid>
      </Grid>

      <Divider sx={{ mb: 3 }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          © 2026 Davidica.Imi rezerv singur toate drepturile.
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Ethereum · Smart Contract
        </Typography>
      </Box>
    </Box>
  );
}
