function customMedia(width: string) {
  return `@media (min-width:${width})`;
}

export const media = {
  laptop: customMedia("768px"),
  desktop: customMedia("1024px"),
};
