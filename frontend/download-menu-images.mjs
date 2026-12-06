
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const menuFile = path.join("src", "pages", "Menu.jsx");
const imageFolder = path.join("public", "images");

const dishes = [
  "Paneer tikka Indian food",
  "Tandoori chicken Indian food",
  "Chicken 65 Indian food",
  "Vegetable seekh kebab",
  "Hyderabadi chicken biryani",
  "Mutton biryani Indian food",
  "Paneer biryani",
  "Vegetable dum biryani",
  "Egg biryani Indian food",
  "Butter chicken Indian food",
  "Chicken tikka masala",
  "Mutton rogan josh",
  "Paneer butter masala",
  "Dal makhani",
  "Butter naan Indian bread",
  "Garlic naan Indian bread",
  "Tandoori roti",
  "Gulab jamun Indian dessert",
  "Rasmalai Indian dessert",
  "Double ka meetha dessert",
  "Sweet lassi Indian drink",
  "Mango lassi",
  "Masala chai Indian tea",
  "Fresh lime soda drink",
  "South Indian filter coffee"
];

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function findImage(query) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `filetype:bitmap ${query}`,
    gsrnamespace: "6",
    gsrlimit: "10",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "1200",
    format: "json"
  });

  const url = `https://commons.wikimedia.org/w/api.php?${params}`;

  for (let attempt = 1; attempt <= 4; attempt++) {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "MealMateImageDownloader/1.0 (food menu project)"
      }
    });

    if (response.status === 429) {
      const wait = attempt * 30000;
      console.log(`Rate limited. Waiting ${wait / 1000} seconds...`);
      await sleep(wait);
      continue;
    }

    if (!response.ok) {
      throw new Error(`Image search failed: HTTP ${response.status}`);
    }

    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});

    for (const page of pages) {
      const info = page.imageinfo?.[0];

      if (info?.thumburl || info?.url) {
        return {
          url: info.thumburl || info.url,
          title: page.title,
          license: info.extmetadata?.LicenseShortName?.value || "Check source page",
          artist: info.extmetadata?.Artist?.value || "See source page"
        };
      }
    }

    throw new Error(`No image found for: ${query}`);
  }

  throw new Error(`Wikimedia rate limit persisted for: ${query}`);
}

async function downloadImage(query, filename) {
  const outputPath = path.join(imageFolder, filename);

  console.log(`\nSearching: ${query}`);

  const result = await findImage(query);

  try {
    const metadata = await sharp(outputPath).metadata();

    if (metadata.width && metadata.height) {
      console.log(`Already downloaded and verified: ${filename}`);

      return {
        filename,
        title: result.title,
        license: result.license,
        artist: result.artist,
        source: result.url
      };
    }
  } catch {
    // File does not exist or is invalid; download it below.
  }

  const response = await fetch(result.url, {
    headers: {
      "User-Agent": "MealMateImageDownloader/1.0"
    }
  });

  if (!response.ok) {
    throw new Error(`Download failed for ${filename}: HTTP ${response.status}`);
  }

  const contentType = response.headers.get("content-type") || "";

  if (!contentType.startsWith("image/")) {
    throw new Error(`${filename} did not return an image.`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());

  if (buffer.length < 10000) {
    throw new Error(`${filename} is too small.`);
  }

  await sharp(buffer)
    .jpeg({ quality: 90 })
    .toFile(outputPath);

  const metadata = await sharp(outputPath).metadata();

  if (!metadata.width || !metadata.height) {
    throw new Error(`Image verification failed: ${filename}`);
  }

  console.log(`Downloaded: ${filename} (${metadata.width}x${metadata.height})`);

  return {
    filename,
    title: result.title,
    license: result.license,
    artist: result.artist,
    source: result.url
  };
}

async function main() {
  const originalCode = await fs.readFile(menuFile, "utf8");

  const imageMatches = [
    ...originalCode.matchAll(/"image"\s*:\s*"([^"]+)"/g)
  ];

  if (imageMatches.length !== 25) {
    throw new Error(`Expected 25 dish images, found ${imageMatches.length}.`);
  }

  if (!originalCode.match(/const heroImage\s*=\s*"[^"]+"/)) {
    throw new Error("Could not find heroImage in Menu.jsx.");
  }

  await fs.mkdir(imageFolder, { recursive: true });

  const credits = [];

  for (let i = 0; i < dishes.length; i++) {
    const number = String(i + 1).padStart(2, "0");
    const filename = `menu-item-${number}.jpg`;

    const result = await downloadImage(dishes[i], filename);
    credits.push(result);

    await sleep(8000);
  }

  const hero = await downloadImage(
    "Indian restaurant food biryani feast photography",
    "menu-hero.jpg"
  );

  credits.push(hero);

  let updatedCode = originalCode;
  let index = 0;

  updatedCode = updatedCode.replace(
    /("image"\s*:\s*")([^"]+)(")/g,
    () => {
      index++;
      return `"image": "/images/menu-item-${String(index).padStart(2, "0")}.jpg"`;
    }
  );

  updatedCode = updatedCode.replace(
    /const heroImage\s*=\s*"[^"]+"/,
    'const heroImage = "/images/menu-hero.jpg"'
  );

  if (index !== 25) {
    throw new Error("Image replacement verification failed.");
  }

  await fs.writeFile(
    path.join(imageFolder, "image-credits.txt"),
    credits.map(item => [
      item.filename,
      `Source: ${item.title}`,
      `License: ${item.license}`,
      `Artist: ${item.artist}`,
      `Image URL: ${item.source}`,
      ""
    ].join("\n")).join("\n-------------------------\n\n"),
    "utf8"
  );

  await fs.writeFile(menuFile, updatedCode, "utf8");

  console.log("\nSUCCESS!");
  console.log("All 25 dish images and the hero image are ready.");
  console.log("Menu.jsx has been updated.");
}

main().catch(error => {
  console.error("\nDOWNLOAD STOPPED:", error.message);
  console.error("Menu.jsx has not been modified.");
});
