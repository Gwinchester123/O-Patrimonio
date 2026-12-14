const cloudinaryBaseUrl =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_1600,c_limit,f_auto,q_auto";
const cloudinaryThumbnailBaseUrl =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_480,c_limit,f_auto,q_auto";
const cloudinaryViewerBaseUrl =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_1600,c_limit,f_auto,q_auto";

const louceirasFamilyDefinitions = [
  {
    id: "brauna",
    title: "Família Braúna",
    prefix: "Louceiras_Brauna_Foto",
    count: 8,
  },
  {
    id: "pequeno",
    title: "Família Pequeno",
    prefix: "Louceiras_Pequeno_Foto",
    count: 11,
  },
];

const createFamilyImageUrls = (baseUrl, prefix, count) =>
  Array.from(
    { length: count },
    (_, index) => `${baseUrl}/${prefix}${String(index + 1).padStart(2, "0")}.jpg`,
  );

export const louceirasFamilies = louceirasFamilyDefinitions.map(
  ({ count, ...family }) => ({
    ...family,
    images: createFamilyImageUrls(cloudinaryBaseUrl, family.prefix, count),
    thumbnails: createFamilyImageUrls(
      cloudinaryThumbnailBaseUrl,
      family.prefix,
      count,
    ),
    viewerImages: createFamilyImageUrls(
      cloudinaryViewerBaseUrl,
      family.prefix,
      count,
    ),
  }),
);
