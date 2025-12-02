// const products = [
//   // ... your existing 20 men's products here ...

//   // ---------------- WOMEN'S & MIXED COLLECTION START ----------------

//   {
//     name: "Women Kurta",
//     description:
//       "A flowing floral maxi dress with a V-neckline and adjustable straps. Made from soft rayon fabric, perfect for summer days and beach outings.",
//     price: 59.99,
//     discountPrice: 49.99,
//     countInStock: 25,
//     sku: "WM-DRS-001",
//     category: "Top Wear",
//     brand: "BloomWear",
//     sizes: ["XS", "S", "M", "L", "XL"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Summer Collection",
//     material: "Rayon",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/61r67q9q9FL._SY879_.jpg", altText: "Floral Maxi Dress Front View" },
//       { url: "https://m.media-amazon.com/images/I/617+Rd5nhtL._SY741_.jpg", altText: "Floral Maxi Dress Back View" }
//     ],
//     rating: 4.8,
//     numReviews: 35,
//   },
//   {
//     name: "Women's Rayon Printed Anarkali",
//     description:
//       "A flattering pair of high-rise skinny jeans with stretch denim fabric for ultimate comfort. Features classic five-pocket styling and a zip fly.",
//     price: 49.99,
//     discountPrice: 42.99,
//     countInStock: 40,
//     sku: "WM-JNS-002",
//     category: "Bottom Wear",
//     brand: "DenimCharm",
//     sizes: ["26", "28", "30", "32", "34"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Everyday Essentials",
//     material: "Denim",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/71nd1eiKq5L._SY879_.jpg", altText: "High-Rise Skinny Jeans Front View" },
//       { url: "https://m.media-amazon.com/images/I/71ahyKwJi1L._SY741_.jpg", altText: "High-Rise Skinny Jeans Front View" }

//     ],
//     rating: 4.6,
//     numReviews: 28,
//   },
//   {
//     name: "Women's Rayon Printed Anarkali",
//     description:
//       "Elegant chiffon blouse featuring soft ruffles and a tie-neck design. Lightweight and breathable, ideal for both work and evening occasions.",
//     price: 39.99,
//     discountPrice: 34.99,
//     countInStock: 30,
//     sku: "WM-TOP-003",
//     category: "Top Wear",
//     brand: "ElegantEase",
//     sizes: ["XS", "S", "M", "L", "XL"],
//     colors: ["Ivory", "Peach", "Lilac"],
//     productCollection: "Office Wear",
//     material: "Chiffon",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/81VySXPcPeL._SY741_.jpg", altText: "Chiffon Ruffle Blouse Front View" },
//       { url: "https://m.media-amazon.com/images/I/91Ylq1CmIjL._SY741_.jpg", altText: "Chiffon Ruffle Blouse Front View" }

//     ],
//     rating: 4.7,
//     numReviews: 22,
//   },
//   {
//     name: "Oversized Denim Jacket",
//     description:
//       "A trendy oversized denim jacket with a washed look and front button closure. Perfect layering piece for casual outings.",
//     price: 69.99,
//     discountPrice: 59.99,
//     countInStock: 20,
//     sku: "WM-OUT-004",
//     category: "Top Wear",
//     brand: "StreetMuse",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Streetwear",
//     material: "Denim",
//     gender: "Men",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/61ukPqFWhWL._SY879_.jpg", altText: "Oversized Denim Jacket Front View" },
//       { url: "https://m.media-amazon.com/images/I/61NPPpQkN0L._SY741_.jpg", altText: "Oversized Denim Jacket Front View" }

//     ],
//     rating: 4.9,
//     numReviews: 26,
//   },
//   {
//     name: "Women Length Puffer Jacket",
//     description:
//       "Graceful pleated midi skirt in satin finish. Features an elastic waistband for easy wear and movement.",
//     price: 44.99,
//     discountPrice: 37.99,
//     countInStock: 35,
//     sku: "WM-SKT-005",
//     category: "Top Wear",
//     brand: "StyleBloom",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Casual Wear",
//     material: "Polyester",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/61WNI9TGYNL._SY879_.jpg", altText: "Pleated Midi Skirt Front View" },
//       { url: "https://m.media-amazon.com/images/I/71t3ZIb6bvL._SY741_.jpg", altText: "Pleated Midi Skirt Front View" }

//     ],
//     rating: 4.5,
//     numReviews: 20,
//   },
//   {
//     name: "Puma Men's Solid Classic Fit T-Shirt",
//     description:
//       "Classic cotton crewneck t-shirt with a soft hand feel. A wardrobe staple for layering or standalone wear.",
//     price: 19.99,
//     discountPrice: 14.99,
//     countInStock: 60,
//     sku: "WM-TSH-006",
//     category: "Top Wear",
//     brand: "PureBasics",
//     sizes: ["XS", "S", "M", "L", "XL"],
//     colors: ["White", "Lavender", "Coral"],
//     productCollection: "Basics",
//     material: "Cotton",
//     gender: "Men",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/5160PVcM2+L._SX679_.jpg", altText: "Cotton Crewneck T-Shirt Front View" },
//       { url: "https://m.media-amazon.com/images/I/61V5d+tc7AL._SX679_.jpg", altText: "Cotton Crewneck T-Shirt Front View" }
//     ],
//     rating: 4.6,
//     numReviews: 18,
//   },
//   {
//     name: "Puma Men's RCB Tshirt",
//     description:
//       "Comfortable jogger pants designed for workouts and leisure. Features a high waistband and ankle cuffs for a snug fit.",
//     price: 35.99,
//     discountPrice: 29.99,
//     countInStock: 40,
//     sku: "WM-JGR-007",
//     category: "Top Wear",
//     brand: "FlexActive",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Gray", "Black","Olive", "Black","Lilac"],
//     productCollection: "Activewear",
//     material: "Cotton Blend",
//     gender: "Men",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/61sgfp-xaqL._SX679_.jpg", altText: "Athleisure Jogger Pants Front View" },
//         { url: "https://m.media-amazon.com/images/I/61iXsC+FgZL._SX679_.jpg", altText: "Athleisure Jogger Pants Front View" }

//     ],
//     rating: 4.4,
//     numReviews: 15,
//   },
//   {
//     name: "Sweet Dreams Women Pajama Set",
//     description:
//       "A timeless trench coat with a belt and double-breasted closure. Water-resistant material ensures comfort and style in all seasons.",
//     price: 99.99,
//     discountPrice: 84.99,
//     countInStock: 10,
//     sku: "WM-OUT-008",
//     category: "Bottom Wear",
//     brand: "Urban Classic",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Beige", "Black","Lilac","Olive","Lilac"],
//     productCollection: "Formal Wear",
//     material: "Cotton Blend",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/614rr4hk-HL._SY879_.jpg", altText: "Classic Trench Coat Front View" },
//       { url: "https://m.media-amazon.com/images/I/61rVPog8q6L._SY741_.jpg", altText: "Classic Trench Coat Front View" }
//     ],
//     rating: 4.9,
//     numReviews: 30,
//   },
//   {
//     name: "KOTTY Women’s Regular Fit Sherpa Winter",
//     description:
//       "Cozy knitted cardigan with open front and ribbed cuffs. Ideal for layering over tops and dresses.",
//     price: 45.99,
//     discountPrice: 39.99,
//     countInStock: 25,
//     sku: "WM-KNT-009",
//     category: "Top Wear",
//     brand: "CozyCharm",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Winter Essentials",
//     material: "Wool Blend",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/61nzwwA9EOL._SY879_.jpg", altText: "Knitted Cardigan Sweater Front View" },
//       { url: "https://m.media-amazon.com/images/I/71Wj-r5vyZL._SY741_.jpg", altText: "Knitted Cardigan Sweater Front View" }
//     ],
//     rating: 4.7,
//     numReviews: 19,
//   },
//   {
//     name: "KOTTY Women’s Sleeveless Coral",
//     description:
//       "Soft ribbed cotton tank top with stretch. Great for layering or wearing on its own during warmer days.",
//     price: 14.99,
//     discountPrice: 11.99,
//     countInStock: 45,
//     sku: "WM-TNK-010",
//     category: "Top Wear",
//     brand: "Everyday Fit",
//     sizes: ["XS", "S", "M", "L", "XL"],
//     colors: ["White", "Black", "Nude"],
//     productCollection: "Basics",
//     material: "Cotton",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/519kTBKkrNL._SY879_.jpg", altText: "Ribbed Tank Top Front View" },
//       { url: "https://m.media-amazon.com/images/I/51KhP3PYg3L._SY741_.jpg", altText: "Ribbed Tank Top Front View" }
//     ],
//     rating: 4.3,
//     numReviews: 17,
//   },
//   {
//     name: "Amazon Brand - INKAST ",
//     description:
//       "Modern lightweight bomber jacket with zip closure, ribbed collar, and cuffs. A stylish outerwear choice for cool evenings.",
//     price: 75.99,
//     discountPrice: 65.99,
//     countInStock: 15,
//     sku: "MN-OUT-011",
//     category: "Bottom Wear",
//     brand: "AeroStreet",
//     sizes: ["M", "L", "XL", "XXL"],
//     colors: ["Olive", "Black"],
//     productCollection: "Urban Collection",
//     material: "Polyester",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/61oXXFBJ1EL._SY879_.jpg", altText: "Men’s Lightweight Bomber Jacket Front View" },
//       { url: "https://m.media-amazon.com/images/I/81lcf18EBPL._SY741_.jpg", altText: "Men’s Lightweight Bomber Jacket Front View" }
//     ],
//     rating: 4.8,
//     numReviews: 21,
//   },
//   {
//     name: "Boldfit Sports T-Shirt for Women",
//     description:
//       "Supportive and comfortable sports bra designed for medium-impact workouts. Features racerback style for flexibility.",
//     price: 25.99,
//     discountPrice: 20.99,
//     countInStock: 50,
//     sku: "WM-SPB-012",
//     category: "Top Wear",
//     brand: "FlexFit",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Active Collection",
//     material: "Nylon Blend",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/71NNxko3SXL._SX679_.jpg", altText: "Women’s Sports Bra Front View" },
//       { url: "https://m.media-amazon.com/images/I/61hbxihay2L._SX679_.jpg", altText: "Women’s Sports Bra Front View" }
//     ],
//     rating: 4.7,
//     numReviews: 23,
//   },
//   {
//     name: "Tokyo Talkies womens Jacket",
//     description:
//       "Breathable linen shorts featuring side pockets and elastic waistband. Ideal for casual beach outings.",
//     price: 32.99,
//     discountPrice: 27.99,
//     countInStock: 40,
//     sku: "WM-SRT-013",
//     category: "Bottom Wear",
//     brand: "BreezyStyle",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Vacation Wear",
//     material: "Linen",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/71L-u39S0iL._SY741_.jpg", altText: "Summer Linen Shorts Front View" },
//       { url: "https://m.media-amazon.com/images/I/616f14GfwfL._SY741_.jpg", altText: "Athletic Performance T-Shirt Front View" }
//     ],
//     rating: 4.5,
//     numReviews: 14,
//   },
//   {
//     name: "Athletic Performance T-Shirt",
//     description:
//       "Quick-dry performance t-shirt designed with breathable mesh panels. Keeps you cool during intense workouts.",
//     price: 29.99,
//     discountPrice: 24.99,
//     countInStock: 50,
//     sku: "MN-ACT-014",
//     category: "Top Wear",
//     brand: "ProMotion",
//     sizes: ["S", "M", "L", "XL", "XXL"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Activewear",
//     material: "Polyester",
//     gender: "Men",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/51YQCXZZjxL._SX679_.jpg", altText: "Athletic Performance T-Shirt Front View" },
//       { url: "https://m.media-amazon.com/images/I/51qusd3u2WL._SX679_.jpg", altText: "Summer Linen Shorts Front View" }
//     ],
//     rating: 4.6,
//     numReviews: 19,
//   },
//   {
//     name: "Women’s Pullover Hoodie",
//     description:
//       "Soft cotton pullover hoodie with kangaroo pocket and ribbed cuffs. Cozy yet stylish for casual days.",
//     price: 55.99,
//     discountPrice: 49.99,
//     countInStock: 25,
//     sku: "WM-HD-015",
//     category: "Top Wear",
//     brand: "ComfyWear",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Winter Essentials",
//     material: "Cotton Fleece",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/71w+fiWc3OL._SY741_.jpg ", altText: "Women’s Pullover Hoodie Front View" },
//       { url: "https://m.media-amazon.com/images/I/51mKfC1+-cL._SY741_.jpg", altText: "Wrap Blouse Front View" }
//     ],
//     rating: 4.8,
//     numReviews: 30,
//   },
//   {
//     name: "RIOUS Women Oversize Sweatshirt",
//     description:
//       "A feminine wrap blouse with side tie detail and long sleeves. Flattering V-neckline makes it perfect for office or casual outings.",
//     price: 42.99,
//     discountPrice: 36.99,
//     countInStock: 30,
//     sku: "WM-TOP-016",
//     category: "Top Wear",
//     brand: "ChicVibe",
//     sizes: ["XS", "S", "M", "L"],
//     colors: ["Olive", "Black","Lilac"],
//     productCollection: "Smart Casual",
//     material: "Polyester",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/41WLovXfeeL._SY741_.jpg", altText: "Wrap Blouse Front View" },
//       { url: "https://m.media-amazon.com/images/I/41aDVKqox3L._SY741_.jpg", altText: "Women’s Pullover Hoodie Front View" }
//     ],
//     rating: 4.6,
//     numReviews: 25,
//   },
//   {
//     name: "Men’s Formal Blazer",
//     description:
//       "Tailored slim-fit blazer in wrinkle-resistant fabric. Ideal for office or formal occasions, featuring a two-button closure.",
//     price: 120,
//     discountPrice: 99,
//     countInStock: 10,
//     sku: "MN-BLZ-017",
//     category: "Bottom Wear",
//     brand: "ExecutiveStyle",
//     sizes: ["M", "L", "XL", "XXL"],
//     colors: ["Navy", "Olive", "Black","Lilac"],
//     productCollection: "Business Wear",
//     material: "Polyester Blend",
//     gender: "Men",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/61k1S-Xag8L._SX679_.jpg", altText: "Men’s Formal Blazer Front View" },
//       { url: "https://m.media-amazon.com/images/I/711nOUzw4nL._SX679_.jpg", altText: "Casual Linen Shirt Dress Front View" }
//     ],
//     rating: 4.9,
//     numReviews: 27,
//   },
//   {
//     name: "Women's Cotton Embroidery Straight Kurti",
//     description:
//       "Lightweight linen shirt dress with roll-up sleeves and waist tie. Perfect blend of style and comfort.",
//     price: 65.99,
//     discountPrice: 55.99,
//     countInStock: 20,
//     sku: "WM-DRS-018",
//     category: "Top Wear",
//     brand: "LinenLuxe",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Olive", "White","Olive", "Black","Lilac"],
//     productCollection: "Casual Wear",
//     material: "Linen",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/51JqN4agrPL._SY879_.jpg", altText: "Casual Linen Shirt Dress Front View" },
//       { url: "https://m.media-amazon.com/images/I/61+2tFMaGTL._SY741_.jpg", altText: "Men’s Formal Blazer Front View" }
//     ],
//     rating: 4.7,
//     numReviews: 16,
//   },
//   {
//     name: "Puffer Jacket",
//     description:
//       "Warm insulated puffer jacket with zip closure and side pockets. Water-resistant finish for cold and wet days.",
//     price: 89.99,
//     discountPrice: 79.99,
//     countInStock: 12,
//     sku: "WM-OUT-019",
//     category: "Top Wear",
//     brand: "ArcticWear",
//     sizes: ["S", "M", "L", "XL"],
//     colors: ["Black", "Navy", "Red","Olive","Lilac"],
//     productCollection: "Winter Essentials",
//     material: "Polyester",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/61EtGWGHh-L._SX679_.jpg", altText: "Puffer Jacket Front View" },
//       { url: "https://m.media-amazon.com/images/I/71VEREYk-pL._SX679_.jpg", altText: "Unisex Relaxed Fit Sweatshirt Front View" }
//     ],
//     rating: 4.8,
//     numReviews: 24,
//   },
//   {
//     name: "Unisex Relaxed Fit Sweatshirt",
//     description:
//       "Soft fleece sweatshirt in relaxed fit for all-day comfort. Simple design makes it perfect for both men and women.",
//     price: 39.99,
//     discountPrice: 34.99,
//     countInStock: 50,
//     sku: "UNX-SWT-020",
//     category: "Top Wear",
//     brand: "ComfyStreet",
//     sizes: ["S", "M", "L", "XL", "XXL"],
//     colors: ["Gray", "Black", "Beige"],
//     productCollection: "Unisex Collection",
//     material: "Cotton Fleece",
//     gender: "Women",
//     images: [
//       { url: "https://m.media-amazon.com/images/I/61G-TFxxVcL._SY741_.jpg", altText: "Unisex Relaxed Fit Sweatshirt Front View" },
//       { url: "https://m.media-amazon.com/images/I/51ZDtagJeVL._SY741_.jpg", altText: "Puffer Jacket Front View" }
//     ],
//     rating: 4.5,
//     numReviews: 21,
//   },
// ];
const products =[
  {
    "name": "Women Kurta",
    "description": "A flowing floral maxi dress with a V-neckline and adjustable straps. Made from soft rayon fabric, perfect for summer days and beach outings.",
    "price": 59.99,
    "discountPrice": 49.99,
    "countInStock": 25,
    "sku": "WM-DRS-001",
    "category": "Top Wear",
    "brand": "BloomWear",
    "sizes": ["XS", "S", "M", "L", "XL"],
    "colors": ["Olive", "Black", "Lilac"],
    "productCollection": "Summer Collection",
    "material": "Rayon",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71DCFWHFolL._SY879_.jpg", "altText": "Floral Maxi Dress Front View" },
      { "url": "https://m.media-amazon.com/images/I/71FXjQRsqfL._SY741_.jpg", "altText": "Floral Maxi Dress Back View" }
    ],
    "rating": 4.8,
    "numReviews": 35
  },
  {
    "name": "Men Chino Pants",
    "description": "Slim-fit chinos with stretch for comfort and a tapered ankle. Ideal for casual and semi-formal wear.",
    "price": 39.99,
    "discountPrice": 29.99,
    "countInStock": 40,
    "sku": "MN-CHN-002",
    "category": "Bottom Wear",
    "brand": "Modern Fit",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Beige", "Navy", "Black"],
    "productCollection": "Essentials",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/614vGVm2glL._SY879_.jpg", "altText": "Chino Pants Front" },
      { "url": "https://m.media-amazon.com/images/I/51850kPIOzL._SY741_.jpg", "altText": "Chino Pants Back" }
    ],
    "rating": 4.5,
    "numReviews": 78
  },
  {
    "name": "Unisex Hoodie",
    "description": "Cozy fleece hoodie with kangaroo pocket and adjustable drawstring hood. Comfortable for everyday wear.",
    "price": 49.99,
    "discountPrice": 39.99,
    "countInStock": 60,
    "sku": "UN-HOD-003",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
    "colors": ["Grey", "Black", "Navy"],
    "productCollection": "Winter Warmers",
    "material": "Fleece",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71BZ58OS2oL._SY879_.jpg", "altText": "Hoodie Front View" },
      { "url": "https://m.media-amazon.com/images/I/81tSN6YjHYL._SY741_.jpg", "altText": "Hoodie Back View" }
    ],
    "rating": 4.6,
    "numReviews": 142
  },
  {
    "name": "Women Straight Jeans",
    "description": "Classic straight-leg jeans with natural stretch and mid-rise waist. Durable and versatile.",
    "price": 49.99,
    "discountPrice": 39.99,
    "countInStock": 35,
    "sku": "WM-JNS-004",
    "category": "Bottom Wear",
    "brand": "Street Style",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Blue", "Black"],
    "productCollection": "Denim Days",
    "material": "Denim",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/81fHy2BH2+L._SY741_.jpg", "altText": "Straight Jeans Front" },
      { "url": "https://m.media-amazon.com/images/I/71czIoZ1ogL._SY741_.jpg", "altText": "Straight Jeans Back" }
    ],
    "rating": 4.4,
    "numReviews": 54
  },
  {
    "name": "Men Polo Tee",
    "description": "Breathable cotton polo with ribbed collar and button placket — smart casual staple.",
    "price": 24.99,
    "discountPrice": 19.99,
    "countInStock": 80,
    "sku": "MN-POL-005",
    "category": "Top Wear",
    "brand": "Modern Fit",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Red", "White", "Navy"],
    "productCollection": "Essentials",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71bd97kP+UL._SY879_.jpg", "altText": "Polo Tee Front" },
      { "url": "https://m.media-amazon.com/images/I/511U05v0SSL._SY741_.jpg", "altText": "Polo Closeup" }
    ],
    "rating": 4.3,
    "numReviews": 98
  },
  {
    "name": "Women Palazzo Pants",
    "description": "Flowy palazzo pants with elastic waist, perfect for relaxed summer style.",
    "price": 34.99,
    "discountPrice": 27.99,
    "countInStock": 50,
    "sku": "WM-PLZ-006",
    "category": "Bottom Wear",
    "brand": "BloomWear",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Olive", "White", "Lilac"],
    "productCollection": "Summer Collection",
    "material": "Viscose",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71Ujl9il6aL._SY879_.jpg", "altText": "Palazzo Pants Front" },
      { "url": "https://m.media-amazon.com/images/I/61lSfmOmL2L._SX679_.jpg", "altText": "Palazzo Pants Back" }
    ],
    "rating": 4.7,
    "numReviews": 61
  },
  {
    "name": "Men Denim Jacket",
    "description": "Classic denim jacket with button front and chest pockets. Layer-friendly and rugged.",
    "price": 69.99,
    "discountPrice": 59.99,
    "countInStock": 20,
    "sku": "MN-DJK-007",
    "category": "Top Wear",
    "brand": "Street Style",
    "sizes": ["M", "L", "XL", "XXL"],
    "colors": ["Blue", "Black"],
    "productCollection": "Denim Days",
    "material": "Denim",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61CIVMG34jL._SX679_.jpg", "altText": "Denim Jacket Front" },
      { "url": "https://m.media-amazon.com/images/I/613Mmv5Ga+L._SY741_.jpg", "altText": "Denim Jacket Back" }
    ],
    "rating": 4.6,
    "numReviews": 87
  },
  {
    "name": "Women Silk Blouse",
    "description": "Luxurious silk blouse with subtle sheen and button cuffs — elegant evening wear.",
    "price": 89.99,
    "discountPrice": 74.99,
    "countInStock": 15,
    "sku": "WM-BLS-008",
    "category": "Top Wear",
    "brand": "Fashionista",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Pink", "Black", "White"],
    "productCollection": "Evening Edit",
    "material": "Silk",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61I7I-r4F9L._SY879_.jpg", "altText": "Silk Blouse Front" },
      { "url": "https://m.media-amazon.com/images/I/61yckId5dnL._SY741_.jpg", "altText": "Silk Fabric Closeup" }
    ],
    "rating": 4.9,
    "numReviews": 44
  },
  {
    "name": "Men Sweatpants",
    "description": "Relaxed-fit sweatpants with cuffed ankles and elastic waistband for weekend comfort.",
    "price": 29.99,
    "discountPrice": 22.99,
    "countInStock": 70,
    "sku": "MN-SWP-009",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Grey", "Black", "Navy"],
    "productCollection": "Athleisure",
    "material": "Polyester",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61GLMPUhFwL._SY879_.jpg", "altText": "Sweatpants Front" },
      { "url": "https://m.media-amazon.com/images/I/619S9CHdtWL._SY741_.jpg", "altText": "Sweatpants Back" }
    ],
    "rating": 4.2,
    "numReviews": 120
  },
  {
    "name": "Women A-Line Skirt",
    "description": "Midi A-line skirt with breathable cotton blend and side zip. Feminine silhouette.",
    "price": 39.99,
    "discountPrice": 31.99,
    "countInStock": 42,
    "sku": "WM-SKT-010",
    "category": "Bottom Wear",
    "brand": "ChicStyle",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Red", "Black", "Navy"],
    "productCollection": "Spring Edit",
    "material": "Cotton",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71Uq+LADMDL._SY879_.jpg", "altText": "A-Line Skirt Front" },
      { "url": "https://m.media-amazon.com/images/I/613dX6OlV7L._SY741_.jpg", "altText": "A-Line Skirt Back" }
    ],
    "rating": 4.5,
    "numReviews": 33
  },
  {
    "name": "Unisex Basic T-Shirt",
    "description": "Soft jersey t-shirt with regular fit — wardrobe essential available in many colors.",
    "price": 14.99,
    "discountPrice": 9.99,
    "countInStock": 200,
    "sku": "UN-TEE-011",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
    "colors": ["White", "Black", "Red", "Blue", "Green", "Yellow"],
    "productCollection": "Essentials",
    "material": "Cotton",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61WYx598KKL._SY879_.jpg", "altText": "Basic T-Shirt Front" },
      { "url": "https://m.media-amazon.com/images/I/61qOOwYhW-L._SY741_.jpg", "altText": "Basic T-Shirt Front" }
    ],
    "rating": 4.1,
    "numReviews": 310
  },
  {
    "name": "Women Crop Top",
    "description": "Lightweight cropped top with square neckline and elastic hem for a snug fit.",
    "price": 19.99,
    "discountPrice": 14.99,
    "countInStock": 55,
    "sku": "WM-CPT-012",
    "category": "Top Wear",
    "brand": "Beach Breeze",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Pink", "White", "Blue"],
    "productCollection": "Summer Collection",
    "material": "Viscose",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/51XtFmuMAJL._SY879_.jpg", "altText": "Crop Top Front" },
      { "url": "https://m.media-amazon.com/images/I/41Da5342VNL.jpg", "altText": "Crop Top Back" }
    ],
    "rating": 4.4,
    "numReviews": 26
  },
  {
    "name": "Men Linen Shirt",
    "description": "Breathable linen shirt with relaxed fit and roll-up sleeves — ideal for warm weather.",
    "price": 44.99,
    "discountPrice": 34.99,
    "countInStock": 30,
    "sku": "MN-LNS-013",
    "category": "Top Wear",
    "brand": "Modern Fit",
    "sizes": ["M", "L", "XL", "XXL"],
    "colors": ["White", "Beige", "Olive"],
    "productCollection": "Resort Edit",
    "material": "Linen",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61VQWLveHsL._SX679_.jpg", "altText": "Linen Shirt Front" },
      { "url": "https://m.media-amazon.com/images/I/71TQ9GpWqKL._SY741_.jpg", "altText": "Linen Shirt Front" }
    ],
    "rating": 4.6,
    "numReviews": 49
  },
  {
    "name": "Women Wrap Dress",
    "description": "Elegant wrap dress with tie waist and soft drape. Versatile for day and evening.",
    "price": 69.99,
    "discountPrice": 54.99,
    "countInStock": 22,
    "sku": "WM-WRD-014",
    "category": "Top Wear",
    "brand": "Fashionista",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Lilac", "Navy", "Black"],
    "productCollection": "Evening Edit",
    "material": "Rayon",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61puwvhaPxL._SY879_.jpg", "altText": "Wrap Dress Front" },
      { "url": "https://m.media-amazon.com/images/I/812DplA7+GL._SX569_.jpg", "altText": "Wrap Dress Back" }
    ],
    "rating": 4.8,
    "numReviews": 71
  },
  {
    "name": "Men Formal Trousers",
    "description": "Tailored formal trousers with crease and side pockets. Smart choice for office wear.",
    "price": 59.99,
    "discountPrice": 44.99,
    "countInStock": 34,
    "sku": "MN-FTR-015",
    "category": "Bottom Wear",
    "brand": "Modern Fit",
    "sizes": ["M", "L", "XL", "XXL"],
    "colors": ["Black", "Grey", "Navy"],
    "productCollection": "Workwear",
    "material": "Polyester",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61a3gI3oj5L._SY879_.jpg", "altText": "Formal Trousers Front" },
      { "url": "https://m.media-amazon.com/images/I/812759jc6OL._SX569_.jpg", "altText": "Formal Trousers Front" }
    ],
    "rating": 4.3,
    "numReviews": 58
  },
  {
    "name": "Women Shrug",
    "description": "Light knitted shrug for layering over dresses and tops. Soft and stretchy.",
    "price": 24.99,
    "discountPrice": 19.99,
    "countInStock": 48,
    "sku": "WM-SHR-016",
    "category": "Top Wear",
    "brand": "ChicStyle",
    "sizes": ["S", "M", "L"],
    "colors": ["White", "Grey", "Pink"],
    "productCollection": "Spring Edit",
    "material": "Viscose",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/41rOCaJbCaL._SX679_.jpg", "altText": "Shrug Front" },
      { "url": "https://m.media-amazon.com/images/I/51q7qS3pIzL._SX679_.jpg", "altText": "Shrug Front" }
    ],
    "rating": 4.2,
    "numReviews": 19
  },
  {
    "name": "Men Graphic Tee",
    "description": "Casual graphic t-shirt printed with modern artwork. Comfortable cotton jersey.",
    "price": 18.99,
    "discountPrice": 14.99,
    "countInStock": 95,
    "sku": "MN-GRT-017",
    "category": "Top Wear",
    "brand": "Street Style",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Black", "White", "Red"],
    "productCollection": "Streetwear",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/7166is6WezL._SY741_.jpg", "altText": "Graphic Tee Front" },
      { "url": "https://m.media-amazon.com/images/I/71BLQklVwOL._SY741_.jpg", "altText": "Graphic Tee Front" }
    ],
    "rating": 4.0,
    "numReviews": 205
  },
  {
    "name": "Women Crop Jacket",
    "description": "Lightweight crop jacket with zip front and stand collar — edgy and chic.",
    "price": 54.99,
    "discountPrice": 44.99,
    "countInStock": 18,
    "sku": "WM-CJK-018",
    "category": "Top Wear",
    "brand": "ChicStyle",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Black", "Olive"],
    "productCollection": "Streetwear",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61LIhRsF7WL._SY879_.jpg", "altText": "Crop Jacket Front" },
        { "url": "https://m.media-amazon.com/images/I/71GU343JVOL._SY741_.jpg", "altText": "Crop Jacket Front" }

    ],
    "rating": 4.5,
    "numReviews": 22
  },
  {
    "name": "Men Cargo Shorts",
    "description": "Functional cargo shorts with multiple pockets and durable fabric for outdoor use.",
    "price": 34.99,
    "discountPrice": 27.99,
    "countInStock": 47,
    "sku": "MN-CRS-019",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Olive", "Khaki", "Navy"],
    "productCollection": "Outdoor",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71JFpKzrrZL._SX679_.jpg", "altText": "Cargo Shorts Front" },
      { "url": "https://m.media-amazon.com/images/I/61lUkrAU3KL._SX679_.jpg", "altText": "Cargo Shorts Front" }

    ],
    "rating": 4.1,
    "numReviews": 39
  },
  {
    "name": "Women Knit Sweater",
    "description": "Chunky knit sweater with dropped shoulders and cozy fit for cold days.",
    "price": 59.99,
    "discountPrice": 49.99,
    "countInStock": 28,
    "sku": "WM-KSW-020",
    "category": "Top Wear",
    "brand": "Fashionista",
    "sizes": ["S", "M", "L"],
    "colors": ["Cream", "Grey", "Navy"],
    "productCollection": "Winter Warmers",
    "material": "Wool",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71xottFf+3L._SY879_.jpg", "altText": "Knit Sweater Front" },
      { "url": "https://m.media-amazon.com/images/I/71r58UWdH8L._SY741_.jpg", "altText": "Knit Sweater Front" }

    ],
    "rating": 4.7,
    "numReviews": 65
  },
  {
    "name": "Men Blazer",
    "description": "Tailored blazer with slim lapel and structured shoulders — office-ready.",
    "price": 129.99,
    "discountPrice": 99.99,
    "countInStock": 12,
    "sku": "MN-BLR-021",
    "category": "Top Wear",
    "brand": "Modern Fit",
    "sizes": ["M", "L", "XL", "XXL"],
    "colors": ["Black", "Grey", "Navy"],
    "productCollection": "Workwear",
    "material": "Polyester",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61ALctwpeNL._SY879_.jpg", "altText": "Blazer Front" },
      { "url": "https://m.media-amazon.com/images/I/71y6x+fHUcL._SY741_.jpg", "altText": "Blazer Back" }
    ],
    "rating": 4.6,
    "numReviews": 32
  },
  {
    "name": "Women Tunic Top",
    "description": "Longline tunic with side slits and breathable fabric, perfect with leggings.",
    "price": 29.99,
    "discountPrice": 24.99,
    "countInStock": 63,
    "sku": "WM-TUN-022",
    "category": "Top Wear",
    "brand": "BloomWear",
    "sizes": ["XS", "S", "M", "L", "XL"],
    "colors": ["Blue", "Green", "White"],
    "productCollection": "Everyday",
    "material": "Cotton",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71veJMi3lmL._SY879_.jpg", "altText": "Tunic Top Front" },
            { "url": "https://m.media-amazon.com/images/I/61m1Uh4bKGL._SY741_.jpg", "altText": "Tunic Top Front" }

    ],
    "rating": 4.3,
    "numReviews": 28
  },
  {
    "name": "Men Hoodie Vest",
    "description": "Sleeveless hoodie vest for layering over tees and shirts during transitional weather.",
    "price": 34.99,
    "discountPrice": 28.99,
    "countInStock": 44,
    "sku": "MN-HVT-023",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": ["M", "L", "XL", "XXL"],
    "colors": ["Black", "Grey"],
    "productCollection": "Athleisure",
    "material": "Polyester",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/711zKMJOajL._SY879_.jpg", "altText": "Hoodie Vest Front" },
            { "url": "https://m.media-amazon.com/images/I/61+iLaiJE1L._SY741_.jpg", "altText": "Hoodie Vest Front" }

    ],
    "rating": 4.1,
    "numReviews": 16
  },
  {
    "name": "Women Denim Shorts",
    "description": "High-waisted denim shorts with frayed hem. Casual and comfortable for warm months.",
    "price": 27.99,
    "discountPrice": 19.99,
    "countInStock": 58,
    "sku": "WM-DSH-024",
    "category": "Bottom Wear",
    "brand": "Street Style",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Blue", "Black"],
    "productCollection": "Denim Days",
    "material": "Denim",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71dwfGI4SML._SY741_.jpg", "altText": "Denim Shorts Front" },
            { "url": "https://m.media-amazon.com/images/I/71caYSD7itL._SY741_.jpg", "altText": "Denim Shorts Front" }

    ],
    "rating": 4.2,
    "numReviews": 47
  },
  {
    "name": "Men Thermal Top",
    "description": "Insulating thermal top with snug fit to retain warmth in cold weather.",
    "price": 22.99,
    "discountPrice": 17.99,
    "countInStock": 85,
    "sku": "MN-THM-025",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Grey", "Black"],
    "productCollection": "Winter Warmers",
    "material": "Wool",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61Hx8MAnpRL._SY741_.jpg", "altText": "Thermal Top Front" },
            { "url": "https://m.media-amazon.com/images/I/619q3J-821L._SY741_.jpg", "altText": "Thermal Top Front" }

    ],
    "rating": 4.0,
    "numReviews": 71
  },
  {
    "name": "Women Slip Dress",
    "description": "Silky slip dress with adjustable straps and bias cut for smooth drape.",
    "price": 54.99,
    "discountPrice": 44.99,
    "countInStock": 26,
    "sku": "WM-SLP-026",
    "category": "Top Wear",
    "brand": "BloomWear",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Black", "Lilac", "Olive"],
    "productCollection": "Evening Edit",
    "material": "Silk",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/31eqIx3wy8L.jpg", "altText": "Slip Dress Front" },
            { "url": "https://m.media-amazon.com/images/I/41387QQi16L.jpg", "altText": "Slip Dress Front" }

    ],
    "rating": 4.9,
    "numReviews": 52
  },
  {
    "name": "Men Athletic Shorts",
    "description": "Lightweight athletic shorts with moisture-wicking fabric and inner brief.",
    "price": 21.99,
    "discountPrice": 16.99,
    "countInStock": 100,
    "sku": "MN-ATS-027",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "Blue"],
    "productCollection": "Athleisure",
    "material": "Polyester",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61KEeSX9GGL._SY879_.jpg", "altText": "Athletic Shorts Front" },
            { "url": "https://m.media-amazon.com/images/I/5176SN6Q6TL._SY741_.jpg", "altText": "Athletic Shorts Front" }

    ],
    "rating": 4.2,
    "numReviews": 88
  },
  {
    "name": "Women Blazer Dress",
    "description": "Structured blazer dress with single-button closure and flattering tailoring.",
    "price": 119.99,
    "discountPrice": 89.99,
    "countInStock": 10,
    "sku": "WM-BDR-028",
    "category": "Top Wear",
    "brand": "Fashionista",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Black", "Navy"],
    "productCollection": "Workwear",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61PcnsJDXwL._SY741_.jpg", "altText": "Blazer Dress Front" },
            { "url": "https://m.media-amazon.com/images/I/712U3aHXHuL._SY741_.jpg", "altText": "Blazer Dress Front" }

    ],
    "rating": 4.7,
    "numReviews": 15
  },
  {
    "name": "Men Track Jacket",
    "description": "Sporty track jacket with zip closure and contrast panels — great for warm-ups.",
    "price": 49.99,
    "discountPrice": 39.99,
    "countInStock": 36,
    "sku": "MN-TJK-029",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": ["M", "L", "XL"],
    "colors": ["Navy", "Red", "Black"],
    "productCollection": "Athleisure",
    "material": "Polyester",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/619xMvtqClL._SY879_.jpg", "altText": "Track Jacket Front" },
            { "url": "https://m.media-amazon.com/images/I/71r247wk0xL._SX679_.jpg", "altText": "Track Jacket Front" }

    ],
    "rating": 4.4,
    "numReviews": 67
  },
  {
    "name": "Women High-Waist Leggings",
    "description": "Supportive high-waist leggings with four-way stretch for workouts and daily wear.",
    "price": 29.99,
    "discountPrice": 22.99,
    "countInStock": 90,
    "sku": "WM-LGG-030",
    "category": "Bottom Wear",
    "brand": "Beach Breeze",
    "sizes": ["XS", "S", "M", "L", "XL"],
    "colors": ["Black", "Navy", "Olive"],
    "productCollection": "Athleisure",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/51qnEPB5ACL._SY879_.jpg", "altText": "Leggings Front" },
            { "url": "https://m.media-amazon.com/images/I/51kwGyFfILL._SY741_.jpg", "altText": "Leggings Front" }

    ],
    "rating": 4.6,
    "numReviews": 144
  },
  {
    "name": "Men Summer Shirt",
    "description": "Short-sleeve printed shirt in lightweight rayon for beach and casual outings.",
    "price": 32.99,
    "discountPrice": 24.99,
    "countInStock": 52,
    "sku": "MN-SSR-031",
    "category": "Top Wear",
    "brand": "Beach Breeze",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Yellow", "Blue", "Green"],
    "productCollection": "Summer Collection",
    "material": "Rayon",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/51v-BIDveFL._SY879_.jpg", "altText": "Summer Shirt Front" },
            { "url": "https://m.media-amazon.com/images/I/712JCfVh7JL._SX569_.jpg", "altText": "Summer Shirt Front" }

    ],
    "rating": 4.3,
    "numReviews": 40
  },
  {
    "name": "Women Pencil Skirt",
    "description": "Tailored pencil skirt with stretch and rear vent for ease of movement.",
    "price": 44.99,
    "discountPrice": 34.99,
    "countInStock": 31,
    "sku": "WM-PSK-032",
    "category": "Bottom Wear",
    "brand": "ChicStyle",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Black", "Grey"],
    "productCollection": "Workwear",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/51ZsP87qZ5L._SY741_.jpg", "altText": "Pencil Skirt Front" },
      { "url": "https://m.media-amazon.com/images/I/51ZsP87qZ5L._SY741_.jpg", "altText": "Pencil Skirt Front" }
    ],
    "rating": 4.4,
    "numReviews": 21
  },
  {
    "name": "Men Short Sleeve Shirt",
    "description": "Crisp short sleeve shirt in cotton, great for casual Fridays and summer days.",
    "price": 28.99,
    "discountPrice": 22.99,
    "countInStock": 76,
    "sku": "MN-SSH-033",
    "category": "Top Wear",
    "brand": "Modern Fit",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["White", "Blue", "Pink"],
    "productCollection": "Essentials",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71XX0OTaPbL._SY879_.jpg", "altText": "Short Sleeve Shirt Front" },
            { "url": "https://m.media-amazon.com/images/I/81+t63lD4-L._SX569_.jpg", "altText": "Short Sleeve Shirt Front" }

    ],
    "rating": 4.2,
    "numReviews": 55
  },
  {
    "name": "Women Tunic Dress",
    "description": "Comfortable tunic dress with printed pattern and relaxed fit, easy to style.",
    "price": 49.99,
    "discountPrice": 39.99,
    "countInStock": 38,
    "sku": "WM-TDR-034",
    "category": "Top Wear",
    "brand": "BloomWear",
    "sizes": ["XS", "S", "M", "L", "XL"],
    "colors": ["Lilac", "Olive", "White"],
    "productCollection": "Everyday",
    "material": "Rayon",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/81OS4czw-AL._SY879_.jpg", "altText": "Tunic Dress Front" },
            { "url": "https://m.media-amazon.com/images/I/91ZSdN7g1xL._SY741_.jpg", "altText": "Tunic Dress Front" }

    ],
    "rating": 4.6,
    "numReviews": 29
  },
  {
    "name": "Men Slim Jeans",
    "description": "Slim-fit jeans with slight stretch for a modern silhouette and all-day comfort.",
    "price": 54.99,
    "discountPrice": 44.99,
    "countInStock": 45,
    "sku": "MN-SJM-035",
    "category": "Bottom Wear",
    "brand": "Street Style",
    "sizes": ["M", "L", "XL", "XXL"],
    "colors": ["Blue", "Black"],
    "productCollection": "Denim Days",
    "material": "Denim",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71vSy-vxjvL._SY879_.jpg", "altText": "Slim Jeans Front" },
            { "url": "https://m.media-amazon.com/images/I/91e+3lGL6mL._SX569_.jpg", "altText": "Slim Jeans Front" }

    ],
    "rating": 4.5,
    "numReviews": 110
  },
  {
    "name": "Women Bomber Jacket",
    "description": "Lightweight bomber with ribbed hem and cuffs, great for transitional weather.",
    "price": 64.99,
    "discountPrice": 49.99,
    "countInStock": 21,
    "sku": "WM-BMJ-036",
    "category": "Top Wear",
    "brand": "ChicStyle",
    "sizes": ["S", "M", "L"],
    "colors": ["Olive", "Black", "Red"],
    "productCollection": "Streetwear",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/81BR+AOB5HL._SX569_.jpg", "altText": "Bomber Jacket Front" },
            { "url": "https://m.media-amazon.com/images/I/81cv0z0sy+L._SX569_.jpg", "altText": "Bomber Jacket Front" }

    ],
    "rating": 4.4,
    "numReviews": 23
  },
  {
    "name": "Men Wool Coat",
    "description": "Classic wool coat with longline cut and clean tailoring to fight winter chills.",
    "price": 179.99,
    "discountPrice": 149.99,
    "countInStock": 8,
    "sku": "MN-WCT-037",
    "category": "Top Wear",
    "brand": "Modern Fit",
    "sizes": ["M", "L", "XL"],
    "colors": ["Grey", "Black"],
    "productCollection": "Winter Warmers",
    "material": "Wool",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/416rhsw4UrL._SX679_.jpg", "altText": "Wool Coat Front" },
            { "url": "https://m.media-amazon.com/images/I/61IeJxqtuwL._SX679_.jpg", "altText": "Wool Coat Front" }

    ],
    "rating": 4.8,
    "numReviews": 27
  },
  {
    "name": "Women Cargo Pants",
    "description": "Utility cargo pants with multiple pockets and relaxed fit for street style looks.",
    "price": 44.99,
    "discountPrice": 34.99,
    "countInStock": 33,
    "sku": "WM-CRP-038",
    "category": "Bottom Wear",
    "brand": "Street Style",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Khaki", "Olive", "Black"],
    "productCollection": "Streetwear",
    "material": "Cotton",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61RauFzg7RL._SY879_.jpg", "altText": "Cargo Pants Front" },
            { "url": "https://m.media-amazon.com/images/I/81dBaSCMaqL._SY741_.jpg", "altText": "Cargo Pants Front" }

    ],
    "rating": 4.3,
    "numReviews": 36
  },
  {
    "name": "Men Chambray Shirt",
    "description": "Soft chambray shirt with button-down collar and casual appeal.",
    "price": 37.99,
    "discountPrice": 29.99,
    "countInStock": 43,
    "sku": "MN-CHM-039",
    "category": "Top Wear",
    "brand": "Modern Fit",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Blue", "White"],
    "productCollection": "Essentials",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/81RCi513Y9L._SY879_.jpg", "altText": "Chambray Shirt Front" },
            { "url": "https://m.media-amazon.com/images/I/91e5vccve-L._SY741_.jpg", "altText": "Chambray Shirt Front" }

    ],
    "rating": 4.4,
    "numReviews": 38
  },
  {
    "name": "Women Pleated Skirt",
    "description": "Midi pleated skirt with soft sheen and comfortable waistband.",
    "price": 42.99,
    "discountPrice": 34.99,
    "countInStock": 29,
    "sku": "WM-PLS-040",
    "category": "Bottom Wear",
    "brand": "Fashionista",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Navy", "Red", "Black"],
    "productCollection": "Evening Edit",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/51sLwnZC2+L._SX679_.jpg", "altText": "Pleated Skirt Front" },
            { "url": "https://m.media-amazon.com/images/I/617V-yhCArL._SY741_.jpg", "altText": "Pleated Skirt Front" }

    ],
    "rating": 4.5,
    "numReviews": 20
  },
  {
    "name": "Men Linen Shorts",
    "description": "Relaxed linen shorts with elastic waist — summer essential for comfort.",
    "price": 29.99,
    "discountPrice": 22.99,
    "countInStock": 66,
    "sku": "MN-LNS-041",
    "category": "Bottom Wear",
    "brand": "Beach Breeze",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Beige", "White", "Olive"],
    "productCollection": "Resort Edit",
    "material": "Linen",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71L9L-zgVML._SY879_.jpg", "altText": "Linen Shorts Front" },
            { "url": "https://m.media-amazon.com/images/I/71vtCHQsqUL._SY741_.jpg", "altText": "Linen Shorts Front" }

    ],
    "rating": 4.2,
    "numReviews": 44
  },
  {
    "name": "Women Off-Shoulder Top",
    "description": "Feminine off-shoulder top with elastic neckline and ruffle detail.",
    "price": 26.99,
    "discountPrice": 19.99,
    "countInStock": 54,
    "sku": "WM-OST-042",
    "category": "Top Wear",
    "brand": "BloomWear",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Pink", "White", "Blue"],
    "productCollection": "Summer Collection",
    "material": "Viscose",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/81YCc9IJj-L._SY879_.jpg", "altText": "Off-Shoulder Top Front" },
            { "url": "https://m.media-amazon.com/images/I/81AWMaUPXGL._SX569_.jpg", "altText": "Off-Shoulder Top Front" }

    ],
    "rating": 4.4,
    "numReviews": 31
  },
  {
    "name": "Men Slim Chinos",
    "description": "Modern slim chinos with stretchy fabric and clean finish for smart casual looks.",
    "price": 42.99,
    "discountPrice": 32.99,
    "countInStock": 50,
    "sku": "MN-SLC-043",
    "category": "Bottom Wear",
    "brand": "Modern Fit",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Grey", "Black", "Navy"],
    "productCollection": "Essentials",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/71IQNRUFQzL._SY879_.jpg", "altText": "Slim Chinos Front" },
            { "url": "https://m.media-amazon.com/images/I/71AU7ergcJL._SY741_.jpg", "altText": "Slim Chinos Front" }

    ],
    "rating": 4.3,
    "numReviews": 66
  },
  {
    "name": "Women Ruffle Blouse",
    "description": "Delicate ruffle blouse with button front and subtle print for romantic styling.",
    "price": 36.99,
    "discountPrice": 28.99,
    "countInStock": 37,
    "sku": "WM-RBL-044",
    "category": "Top Wear",
    "brand": "Fashionista",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Pink", "White"],
    "productCollection": "Spring Edit",
    "material": "Cotton",
    "gender": "Women",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/61B0nFLc6lL._SX679_.jpg", "altText": "Ruffle Blouse Front" },
            { "url": "https://m.media-amazon.com/images/I/61qlQT2paRL._SX679_.jpg", "altText": "Ruffle Blouse Front" }

    ],
    "rating": 4.5,
    "numReviews": 18
  },
  {
    "name": "Men Joggers",
    "description": "Tapered joggers with drawstring waist and side pockets — comfy for lounging or light runs.",
    "price": 31.99,
    "discountPrice": 24.99,
    "countInStock": 73,
    "sku": "MN-JGR-045",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Grey", "Black", "Navy"],
    "productCollection": "Athleisure",
    "material": "Polyester",
    "gender": "Men",
    "images": [
      { "url": "https://m.media-amazon.com/images/I/31nESIvS0QL._SY445_SX342_QL70_FMwebp_.jpg", "altText": "Joggers Front" },
            { "url": "https://m.media-amazon.com/images/I/61-lJu4rRuL._SY741_.jpg", "altText": "Joggers Front" }

    ],
    "rating": 4.2,
    "numReviews": 96
  }
]


module.exports = products;
