console.log("PlantPal is growing!");

const plants = ["Rose", "Sunflower", "Cactus"];

plants.forEach((plant, index) => {
   console.log(`${index + 1}. ${plant}`);


const readings = [
 { name: "Dry Soil", moisture: 22 },
 { name: "Watered", moisture: 15 },
 { name: "Drowning", moisture: 64 },
];

function needsWater(list) {
   return list.filter((p) => p.moisture < 30);
}


console.log("Water these:", needsWater(readings).map((p) => p.name));
console.log("");
});
