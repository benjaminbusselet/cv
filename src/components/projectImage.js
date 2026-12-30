// Loads project images by file name, as referenced
// in resumeData.js, instead of importing each image one by one.
const projectImages = import.meta.glob("../assets/*.png", {
  eager: true,
  import: "default",
});

export const imageFor = (filename) => filename && projectImages[`../assets/${filename}`];
