export interface Store {
  id: number;
  name: string;
  profilePicture?: string;
  coverPicture?: string;
}
const stores: Store[] = [
  {
    id: 1,
    name: "Nano Sound Cambodia",
    profilePicture:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQD4FpZlX7MQ-pC3Ee_chGG1ZhjEDvT1-Qq_lNvHy5pAm-8PXUTPsEhsRF&s=10",
    coverPicture:
      "https://scontent.fpnh24-1.fna.fbcdn.net/v/t39.99422-6/843533476_1757938346336508_3073769442132388472_n.png?stp=dst-jpg_tt6&cstp=mx3364x1246&ctp=s3364x1246&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=hqlAj6JyWVwQ7kNvwEnJwBi&_nc_oc=AdrhQmO2hmFeVE5rdcfu99V3rIQeidEwsM8iUgUvkfXR9qqEys_boUEtTUlWO4iD1ug&_nc_zt=14&_nc_ht=scontent.fpnh24-1.fna&_nc_gid=e_jzWEr_tX8ZmR3VjRfplA&_nc_ss=7b389&oh=00_AQTPUyIoi67eAUNsVufJPYvGoSHt1kGLPt34T7jm0c3v4w&oe=6B0CC951",
  },
  {
    id: 2,
    name: "NTX Mall",
    profilePicture:
      "https://scontent.fpnh24-1.fna.fbcdn.net/v/t39.30808-6/868662778_1539600018190157_7844823099861316279_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1920&ctp=s1920x1920&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=TZF9uxnN6UcQ7kNvwEvu8Z2&_nc_oc=AdpTSUtDtHeMeBT_eivp5py0_Aaul2WcCcu-6aSkp7XWkmSOdvzcKGhta8ZB1rH16ck&_nc_zt=23&_nc_ht=scontent.fpnh24-1.fna&_nc_gid=_JbbFUSe0V6KW9wsHsmjAQ&_nc_ss=7b389&oh=00_AQSGw70pKUPkT8w-TgZgIYDCu5rYehg6-Xj7U1WLgmtKvw&oe=6B0CD72B",
    coverPicture:
      "https://scontent.fpnh24-1.fna.fbcdn.net/v/t39.30808-6/873503096_1539610781522414_8158384183720138758_n.jpg?stp=dst-jpg_tt6&cstp=mx3364x1246&ctp=s3364x1246&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=ZPQArW0fk1kQ7kNvwEKX5kO&_nc_oc=AdpwzNrljs72I73MeMkiqfAmfogACMhcyHFqZ-D0vztBpUStbJH0mMjBWew0A6LR5Ds&_nc_zt=23&_nc_ht=scontent.fpnh24-1.fna&_nc_gid=vAOxemm3ko7gsLOs8QmdKg&_nc_ss=7b389&oh=00_AQRYctk3sHgisiBM5KABL5HOts6ill-vf_owsRBkMXlYoA&oe=6B0CBECB",
  },
];
export default stores;
