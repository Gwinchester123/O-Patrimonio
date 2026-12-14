const cloudinaryBaseUrl =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_1600,c_limit,f_auto,q_auto";
const cloudinaryThumbnailBaseUrl =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_480,c_limit,f_auto,q_auto";
const cloudinaryViewerBaseUrl =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_1600,c_limit,f_auto,q_auto";

const boiPaiDoCampoPhotoFiles = [
  "Foto01.png",
  "Foto02.jpg",
  "Foto03.jpg",
  "Foto04.jpg",
  "Foto05.png",
  "Foto06.png",
  "Foto07.jpg",
  "Foto08.png",
  "Foto09.png",
  "Foto10.png",
  "Foto11.png",
  "Foto15.png",
  "Foto16.png",
  "Foto17.png",
  "Foto18.png",
  "Foto19.png",
  "Foto20.png",
  "Foto22.png",
  "Foto23.png",
  "Foto24.png",
  "Foto25.png",
  "Foto26.jpeg",
  "Foto27.jpeg",
  "Foto28.png",
  "Foto29.jpeg",
  "Foto30.jpeg",
  "Foto31.jpeg",
  "Foto32.jpeg",
  "Foto33.jpeg",
  "Foto34.jpeg",
  "Foto35.jpeg",
  "Foto36.jpeg",
  "Foto37.jpeg",
  "Foto38.jpeg",
  "Foto39.jpeg",
  "Foto40.jpeg",
  "Foto41.jpeg",
  "Foto42.jpeg",
  "Foto45.jpeg",
  "Foto46.jpeg",
  "Foto47.jpeg",
  "Foto48.jpg",
  "Foto49.jpg",
  "Foto50.jpg",
  "Foto51.png",
  "Foto53.jpg",
  "Foto54.jpg",
  "Foto55.jpg",
  "Foto56.jpeg",
  "Foto57.png",
  "Foto58.png",
  "Foto59.png",
  "Foto60.png",
  "Foto62.png",
  "Foto63.png",
  "Foto64.png",
  "Foto68.jpg",
  "Foto69.jpg",
  "Foto70.jpg",
  "Foto80.jpg",
  "Foto81.jpg",
  "Foto82.jpg",
  "Foto83.png",
  "Foto84.png",
  "Foto85.png",
  "Foto86.png",
  "Foto87.png",
  "Foto88.png",
  "Foto89.png",
];

export const boiPaiDoCampoImageUrls = Object.fromEntries(
  boiPaiDoCampoPhotoFiles.map((fileName) => [
    fileName,
    `${cloudinaryBaseUrl}/${fileName}`,
  ]),
);

export const boiPaiDoCampoThumbnailUrls = Object.fromEntries(
  boiPaiDoCampoPhotoFiles.map((fileName) => [
    fileName,
    `${cloudinaryThumbnailBaseUrl}/${fileName}`,
  ]),
);

export const boiPaiDoCampoViewerUrls = Object.fromEntries(
  boiPaiDoCampoPhotoFiles.map((fileName) => [
    fileName,
    `${cloudinaryViewerBaseUrl}/${fileName}`,
  ]),
);
