import places from "./data/places.js";
import "dotenv/config";
import cors from "cors";
import express from "express";
import { rateLimit } from "express-rate-limit";
console.log("Anahtar yüklendi mi?", Boolean(process.env.GOOGLE_PLACES_API_KEY));

const app = express();
const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Çok fazla istek gönderdiniz. Lütfen bekleyin." },
});
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    message: "status:ok",
  });
});

app.get("/api/place/:id", limiter, async (req, res) => {
  const id = req.params.id;

  // 1. Mekân listemizde var mı?
  const isAllowed = places.some((place) => place.placeId === id);

  if (!isAllowed) {
    return res.status(403).json({
      error: "Bu mekân listemizde bulunmuyor.",
    });
  }

  try {
    // 2. Google Places API'den mekân bilgilerini al
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${id}`,
      {
        headers: {
          "X-Goog-Api-Key": process.env.GOOGLE_PLACES_API_KEY!,
          "X-Goog-FieldMask":
            "displayName,rating,formattedAddress,userRatingCount,googleMapsUri,photos",
        },
      }
    );

    // 3. Google hata döndürürse işlemi durdur
    if (!response.ok) {
      return res.status(502).json({
        error: "Mekân bilgileri şu anda alınamıyor.",
      });
    }

    const data = await response.json();

    // 4. İlk fotoğrafın referansını al
    const photoName = data.photos?.[0]?.name;

    let photoUrl: string | null = null;

    // 5. Fotoğraf varsa Google'dan URL'sini al
    if (photoName) {
      try {
        const photoResponse = await fetch(
          `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=600&skipHttpRedirect=true`,
          {
            headers: {
              "X-Goog-Api-Key": process.env.GOOGLE_PLACES_API_KEY!,
            },
          }
        );

        if (photoResponse.ok) {
          const photoData = await photoResponse.json();
          photoUrl = photoData.photoUri ?? null;
        }
      } catch (photoError) {
        console.error("Fotoğraf alınamadı:", photoError);
      }
    }

    // 6. Mekân bilgilerini ve fotoğrafı React'e gönder
    return res.json({
      ...data,
      photoUrl,
    });

  } catch (error) {
    console.error("Google Places hatası:", error);

    return res.status(502).json({
      error: "Sunucuda bir bağlantı hatası oluştu.",
    });
  }
});

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda çalışıyor`);
});
