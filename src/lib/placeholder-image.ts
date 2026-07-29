export function placeholderImage(keywords: string, width: number, height: number, lock: number) {
  return `https://loremflickr.com/${width}/${height}/${keywords}/all?lock=${lock}`
}
