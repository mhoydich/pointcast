// Office Noun public catalog, 27 December 2026 purchases. Sources and checks in docs/light-towers.md.
// Stable contract namespace + token ID, Office Noun anchor, display name, coordinates or plate, receipt.
const lots = [
  ["d551609", "no-1", "Unknown Cafe", "01", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d553571", "no-2", "Usagi Bar", "02", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d558775", "no-3", "Haunted House", "03", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d567848", "no-4", "Meow Scream Truck", "04", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d579195", "no-5", "Nekoramen-Ya", "05", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d589408", "no-6", "Catnip Music House", "06", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d594490", "no-7", "Christmas Tree House", "07", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d601578", "no-8", "Moo Moo Milky", "08", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d619560", "no-9", "Black Beer Barrel", "09", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d628463", "no-10", "Meganeko-Ten", "10", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d636425", "no-11", "Moggy Boutique", "11", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d644246", "no-12", "Paw Skyship", "12", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d651806", "no-13", "The Old Barn", "13", "op8TpHM4DxZPefhUde9kLXqAEs11xCDWyf3DzsNaZJcufSgvPPn"],
  ["d659458", "no-14", "Hai-Jinja", "14", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d671987", "no-15", "Kuma-Pan", "15", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d679702", "no-16", "PoPo Potion Shop", "16", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d685899", "no-17", "HEN Minimart", "17", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d692102", "no-18", "Choco Choco Dance", "18", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d697354", "no-19", "Meow Burger", "19", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d706663", "no-20", "TV-Man Hobby Shop", "20", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d712384", "no-21", "Just Say Cheese", "21", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d716667", "no-22", "Meganeko Rihatsu-Ten", "22", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d720613", "no-23", "The Good Mood", "23", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d725284", "no-24", "Yamada Karee", "24", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d727996", "no-25", "Teia Coffee", "25", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d734529", "no-26", "XII Stars", "26", "oo7TKKi9p2xrUpF6nNWCF3uL6wYQ56DQtfT5F4ex4kcLiiM6Qsc"],
  ["d736984", "no-27", "Momo Shop", "27", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d740607", "no-28", "Spooky House", "28", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d743423", "no-29", "Babyguin Balloons", "29", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d746009", "no-30", "Le Petit Café", "30", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d749046", "no-31", "Game (Over) Center", "31", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d749952", "no-32", "Wellerman Tavern", "32", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d751700", "no-33", "Akari Sushi", "33", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d754954", "no-34", "Nyanko Net Cafe", "34", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d759768", "no-36", "Rhapsody Radio House", "36", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d762058", "no-37", "Gacha Catcha", "37", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d764122", "no-38", "Vintage Cinema", "38", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d766223", "no-39", "Shelby Saloon", "39", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d768376", "no-40", "Space Bar", "40", "oo8AnWVRZ4GJymayt6GE3ZrL498okacMR9veaJ44d8xJMbZXud1"],
  ["d770808", "no-41", "Shield of God", "41", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d773275", "no-42", "De Resto", "42", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d775737", "no-42-again", "Kaze Izakaya", "43", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d777840", "no-44", "Monster Burger", "44", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d780040", "no-45", "Mona's Manor", "45", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d781991", "no-46", "Tora Cat Cafe", "46", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d785055", "no-47", "Tokyo Metro", "47", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d786813", "no-48", "Sunshine Rental House", "48", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d788585", "no-49", "Chicky Machine", "49", "op5wnCKjY6fbaPE7KUBRa2VyBXJyWrPQD5evj2tj5R9g7QrgPsc"],
  ["d790352", "no-50", "Wish with Witch", "50", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d793370", "no-51", "King Casino", "51", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["d795507", "no-52", "Lorenzo Laundry", "52", "opHyXFGPVNC57WyPyefarmmb6a2Q3rV3Q6jjgYx2pvEXqS1wDmA"],
  ["t1782", "office", "Office", "2,23", "0x2b16ba0c86ab07c7727e6aef9281bd45f220848ad722da234ccafd8b46e8b7b0"],
  ["t3912", "donut-shop", "Donut Shop", "0,24", "0xcd0ca589aeb7bd9ef5cd2c6e7b872a025b7860430c86ff494e4d7680435aacdd"],
  ["t4295", "mexican-restaurant", "Mexican Restaurant", "3,33", "0x8596c9a04051c877ee224d66ba0fe0beed3be94e58bedc5990d7d05afd1ba4de"],
  ["t1910", "fast-food-restaurant", "Fast Food Restaurant", "-5,18", "0xcd0ca589aeb7bd9ef5cd2c6e7b872a025b7860430c86ff494e4d7680435aacdd"],
  ["t2850", "boujee-matcha-shop", "Boujee Matcha Shop", "10,28", "0x8596c9a04051c877ee224d66ba0fe0beed3be94e58bedc5990d7d05afd1ba4de"],
  ["t2819", "douchey-gym", "Douchey Gym", "-3,35", "0xcd0ca589aeb7bd9ef5cd2c6e7b872a025b7860430c86ff494e4d7680435aacdd"],
  ["t1047", "comedy-club", "Comedy Club", "16,19", "0xcd0ca589aeb7bd9ef5cd2c6e7b872a025b7860430c86ff494e4d7680435aacdd"],
  ["t4274", "cat-cafe", "Cat Cafe", "3,0", "0x8596c9a04051c877ee224d66ba0fe0beed3be94e58bedc5990d7d05afd1ba4de"],
  ["t3148", "womens-clothing-store", "Women’s Clothing Store", "0,1", "0x63325d9efad9874af22ad77fe6023f316abd9b65a152f56ffb56a638c3ae51fe"],
  ["t946", "camp", "Camp", "16,33", "0xd419e68ca0ba6d394b63e59bb0eef75a77cdd1f86159d93c398cb4df6f1ea344"],
  ["t4628", "book-store", "Book Store", "23,27", "0x8596c9a04051c877ee224d66ba0fe0beed3be94e58bedc5990d7d05afd1ba4de"],
  ["t2296", "sushi-restaurant", "Sushi Restaurant", "-10,5", "0x63325d9efad9874af22ad77fe6023f316abd9b65a152f56ffb56a638c3ae51fe"],
  ["t811", "mexican-restaurant-2", "Mexican Restaurant", "31,29", "0xd419e68ca0ba6d394b63e59bb0eef75a77cdd1f86159d93c398cb4df6f1ea344"],
  ["t3957", "elementary-school", "Elementary School", "-30,20", "0x8596c9a04051c877ee224d66ba0fe0beed3be94e58bedc5990d7d05afd1ba4de"],
  ["t2485", "futuristic-farm", "Futuristic Farm", "-29,28", "0xd419e68ca0ba6d394b63e59bb0eef75a77cdd1f86159d93c398cb4df6f1ea344"],
  ["t4130", "skate-park", "Skate Park", "21,4", "0xcd0ca589aeb7bd9ef5cd2c6e7b872a025b7860430c86ff494e4d7680435aacdd"],
  ["t2390", "shiba-co", "Shiba Co.", "26,-3", "0x8596c9a04051c877ee224d66ba0fe0beed3be94e58bedc5990d7d05afd1ba4de"],
  ["t4686", "community-college", "Community College", "-35,10", "0x6b24372a9f690c88c7d1490c0520fde5cc0d9ae87a93e361ee35bd8938c36cbc"],
  ["t4629", "seafood-restaurant", "Seafood Restaurant", "32,-2", "0x6b24372a9f690c88c7d1490c0520fde5cc0d9ae87a93e361ee35bd8938c36cbc"],
  ["t2891", "general-store", "General Store", "16,-21", "0xd419e68ca0ba6d394b63e59bb0eef75a77cdd1f86159d93c398cb4df6f1ea344"],
  ["t1199", "keybored-shop", "Keybored Shop", "13,-24", "0xcd0ca589aeb7bd9ef5cd2c6e7b872a025b7860430c86ff494e4d7680435aacdd"],
  ["t4177", "overpriced-college", "Overpriced College", "4,-33", "0xcd0ca589aeb7bd9ef5cd2c6e7b872a025b7860430c86ff494e4d7680435aacdd"],
  ["t149", "sushi-restaurant-2", "Sushi Restaurant", "-27,-8", "0x63325d9efad9874af22ad77fe6023f316abd9b65a152f56ffb56a638c3ae51fe"],
  ["t4016", "super-terminal", "Super Terminal", "-12,-25", "0x8596c9a04051c877ee224d66ba0fe0beed3be94e58bedc5990d7d05afd1ba4de"],
  ["t2946", "subway-stop", "Subway Stop", "25,-17", "0xd419e68ca0ba6d394b63e59bb0eef75a77cdd1f86159d93c398cb4df6f1ea344"],
  ["t3727", "flea-market", "Flea Market", "-16,-26", "0xcd0ca589aeb7bd9ef5cd2c6e7b872a025b7860430c86ff494e4d7680435aacdd"],
  ["t1766", "sushi-restaurant-3", "Sushi Restaurant", "-34,-8", "0x63325d9efad9874af22ad77fe6023f316abd9b65a152f56ffb56a638c3ae51fe"],
  ["t646", "mexican-restaurant-3", "Mexican Restaurant", "25,-21", "0x63325d9efad9874af22ad77fe6023f316abd9b65a152f56ffb56a638c3ae51fe"],
  ["t1679", "sorority", "Sorority", "22,-27", "0x63325d9efad9874af22ad77fe6023f316abd9b65a152f56ffb56a638c3ae51fe"],
  ["t4523", "cafe", "Cafe", "23,-30", "0xcd0ca589aeb7bd9ef5cd2c6e7b872a025b7860430c86ff494e4d7680435aacdd"],
  ["t3085", "sweet-shop", "Sweet Shop", "-20,-29", "0xd419e68ca0ba6d394b63e59bb0eef75a77cdd1f86159d93c398cb4df6f1ea344"],
  ["t3959", "comedy-club-2", "Comedy Club", "-27,-23", "0x8596c9a04051c877ee224d66ba0fe0beed3be94e58bedc5990d7d05afd1ba4de"],
  ["t2593", "fire-station", "Fire Station", "-30,-25", "0xd419e68ca0ba6d394b63e59bb0eef75a77cdd1f86159d93c398cb4df6f1ea344"],
  ["t969", "mens-clothing-store", "Men’s Clothing Store", "-27,-33", "0x63325d9efad9874af22ad77fe6023f316abd9b65a152f56ffb56a638c3ae51fe"],
  ["t3668", "college-history-dept", "College History Dept.", "-35,-34", "0x63325d9efad9874af22ad77fe6023f316abd9b65a152f56ffb56a638c3ae51fe"],
];

export const collections = {
  d: { street: "Dream Street", by: "Meganeko1991", credit: "https://x.com/Meganeko_Art",
    chain: "Tezos", contract: "KT1RJ6PbjHpwc3M5rw5s2Nbmefwbuwbdxton", path: "dream-street" },
  t: { street: "Turf", by: "Turf", credit: "https://x.com/turfnft",
    chain: "Ethereum", contract: "0x55d89273143de3de00822c9271dbcbd9b44b44c6", path: "turf" },
};

export const places = lots.map(([id, anchor, name, position, tx]) => {
  const side = id[0], token = id.slice(1), info = collections[side];
  const dream = side === "d";
  const location = dream ? "No. " + anchor.split("-")[1] + (anchor.endsWith("again") ? " (second)" : "") : "(" + position.replace(",", ", ") + ")";
  const base = "https://officenoun.xyz/" + info.path + "/";
  return {
    id, name, side, location, token,
    ...(dream ? {} : { xy: position.split(",").map(Number) }),
    image: base + "art/" + (dream ? position : token) + ".webp",
    original: base + "#" + anchor,
    receipt: (dream ? "https://tzkt.io/" : "https://etherscan.io/tx/") + tx,
    market: (dream ? "https://objkt.com/tokens/" : "https://opensea.io/item/ethereum/") + info.contract + "/" + token,
  };
});

export const byId = new Map(places.map(p => [p.id, p]));
export const radio = "d759768", office = "t1782";

// Anybody Street issues its own public house numbers after review. Pin only
// the number. Never include a private, pending or unreviewed drawing.
export const ANYBODY = "https://officenoun.xyz/lot/";
export function plot(id) {
  if (byId.has(id)) return byId.get(id);
  if (typeof id !== "string" || !/^a[1-9][0-9]{0,6}$/.test(id)) return null;
  const n = id.slice(1);
  return { id, side:"a", token:n, name:"Anybody Street No. "+n, original:ANYBODY+"#"+n };
}
export const gap = {
  number: 35, name: "Crypto X Change", token: "756917",
  reason: "Outside the collected set. Both No. 42 buildings keep the artist’s numbering.",
  url: "https://objkt.com/tokens/" + collections.d.contract + "/756917",
};

// Walking is a game on the Turf grid. Never assign geographic coordinates to the owner.
export function blocks(a, b) {
  if (!a?.xy || !b?.xy) return null;
  return Math.abs(a.xy[0] - b.xy[0]) + Math.abs(a.xy[1] - b.xy[1]);
}

export function nearby(id) {
  const here = byId.get(id);
  if (!here) return [];
  const street = places.filter(p => p.side === here.side);
  if (here.side === "t") return street.filter(p => p !== here)
    .sort((a, b) => blocks(a, here) - blocks(b, here) || Number(a.token) - Number(b.token)).slice(0, 2);
  const at = street.indexOf(here);
  return [street[at - 1], street[at + 1]].filter(Boolean);
}
