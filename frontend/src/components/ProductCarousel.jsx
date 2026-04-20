import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Box, Typography, useTheme } from "@mui/material";
import ProductCard from "./ProductCard";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function ProductCarousel({ produse, titlu, onRefresh }) {
  const theme = useTheme();

  if (!produse || produse.length === 0) return null;

  return (
    <Box sx={{ mb: 6 }}>
      {titlu && (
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
          {titlu}
        </Typography>
      )}

      <Box
        sx={{
          ".swiper-pagination-bullet": {
            backgroundColor: theme.palette.primary.main,
          },
          ".swiper-button-next, .swiper-button-prev": {
            color: theme.palette.primary.main,
          },
          ".swiper": {
            pb: 5,
          },
        }}
      >
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={20}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          breakpoints={{
            0: { slidesPerView: 1 },
            480: { slidesPerView: 1.5 },
            768: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3.5 },
            1280: { slidesPerView: 4 },
          }}
        >
          {produse.map((produs, index) => (
            <SwiperSlide key={index} style={{ height: "auto" }}>
              <ProductCard produs={produs} onRefresh={onRefresh} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
}
