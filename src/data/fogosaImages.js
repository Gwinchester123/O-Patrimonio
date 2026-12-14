const cloudinaryBaseUrl =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_1600,c_limit,f_auto,q_auto";
const cloudinaryThumbnailBaseUrl =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_480,c_limit,f_auto,q_auto";
const cloudinaryViewerBaseUrl =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_1600,c_limit,f_auto,q_auto";

const fogosaFamilyDefinitions = [
  {
    id: "broaria-santo-antonio",
    title: "Família 1 - Broaria Santo Antônio",
    prefix: "Fogosa_SA_Foto",
    count: 21,
  },
  {
    id: "liduina-brauna",
    title: "Família 2 - Liduína Braúna",
    prefix: "Fogosa_LB_Foto",
    count: 12,
  },
  {
    id: "cesar-pereira",
    title: "Família 3 - César Pereira",
    prefix: "Fogosa_CP_Foto",
    count: 10,
  },
];

export const fogosaFamilies = fogosaFamilyDefinitions.map(
  ({ count, ...family }) => ({
    ...family,
    images: Array.from({ length: count }, (_, index) => {
      const fileName = `${family.prefix}${String(index + 1).padStart(2, "0")}.jpg`;
      return `${cloudinaryBaseUrl}/${fileName}`;
    }),
    thumbnails: Array.from({ length: count }, (_, index) => {
      const fileName = `${family.prefix}${String(index + 1).padStart(2, "0")}.jpg`;
      return `${cloudinaryThumbnailBaseUrl}/${fileName}`;
    }),
    viewerImages: Array.from({ length: count }, (_, index) => {
      const fileName = `${family.prefix}${String(index + 1).padStart(2, "0")}.jpg`;
      return `${cloudinaryViewerBaseUrl}/${fileName}`;
    }),
  }),
);
